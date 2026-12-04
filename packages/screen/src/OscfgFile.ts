// cspell:ignore Exportor oscfg Redus scrgxmap selfloader Sucess
import fs from 'node:fs';
import path from 'node:path';
import { crc32 } from 'node:zlib';

import SystemAddress from '@novastar/native/SystemAddress';
import type { SenderRedundancyInfo } from '@novastar/native/SenderRedundancyInfo';
import Zip from 'adm-zip';
import { XMLBuilder, XMLParser, XMLValidator } from 'fast-xml-parser';

import { decodeReceivingCardConfig, type ReceivingCardConfig } from './ReceivingCardConfig';
import { assertReceivingCardTarget, type ReceivingCardTarget } from './ReceivingCardTarget';
import { decodeScreenConfig, encodeScreenConfig, type ScrConfig } from './screenConfigFile';
import { writeConfigFile } from './writeConfigFile';

const archiveLimit = 256 * 1024 * 1024;
const expandedLimit = 512 * 1024 * 1024;
const backup = 'backup/';
const mapPath = `${backup}scrgxmap.map`;
const screenPath = `${backup}screen.scr`;
const senderPath = `${backup}sender.cfg`;
const versionPath = `${backup}version.cfg`;
const selfloaderPath = `${backup}selfloader.rcfgx`;
const parser = new XMLParser({ parseTagValue: false });
const builder = new XMLBuilder({ format: true, ignoreAttributes: false, suppressEmptyNode: true });
const xmlNamespaces = {
  '@_xmlns:xsi': 'http://www.w3.org/2001/XMLSchema-instance',
  '@_xmlns:xsd': 'http://www.w3.org/2001/XMLSchema',
};
const redundancyFields = [
  'MasterSenderIndex',
  'MasterPortIndex',
  'SlaveSenderIndex',
  'SlavePortIndex',
] as const;
const versionFields = [
  'LCTVersion',
  'ScanBDVersion',
  'ScanBDRemark',
  'ScanBDType',
  'ScanBDName',
  'ZipFileName',
] as const satisfies readonly (keyof OscfgVersion)[];

/** Sender metadata in NovaLCT `sender.cfg`. The REDU fields use the vendor's one-based indices. */
export interface OscfgSenderConfig {
  /** XML enum member name for the sender model. */
  senderType: string;
  /** Connection name at the time of export, for example `COM4`. */
  connectionName?: string;
  /** Sender port redundancy pairs as they appear in NovaLCT. */
  redundancy: ReadonlyArray<Readonly<Required<SenderRedundancyInfo>>>;
}

/** Optional strings recorded by NovaLCT in the backup's version.cfg. */
export type OscfgVersion = {
  /** NovaLCT software version used to create the backup. */
  LCTVersion?: string;
  /** Receiving-card firmware version. */
  ScanBDVersion?: string;
  /** Receiving-card firmware remarks. */
  ScanBDRemark?: string;
  /** Receiving-card type recorded by the exporter. */
  ScanBDType?: string;
  /** Receiving-card name recorded by the exporter. */
  ScanBDName?: string;
  /** ZIP filename recorded by the exporter. */
  ZipFileName?: string;
};

/** One validated RCFGX file and the zero-based card addresses assigned to it in `scrgxmap.map`. */
export interface OscfgReceivingCardGroup {
  filename: string;
  targets: readonly Readonly<ReceivingCardTarget>[];
  config: ReceivingCardConfig;
}

/** The configuration payload in a NovaLCT 5.9.4 offline screen backup. */
export interface OscfgConfig {
  screen?: ScrConfig;
  sender?: OscfgSenderConfig;
  version?: OscfgVersion;
  /** Optional export of the NovaLCT editor's current model. It has no address assignment. */
  selfloader?: ReceivingCardConfig;
  receivingCards: readonly OscfgReceivingCardGroup[];
  readFailures: readonly Readonly<ReceivingCardTarget>[];
  /** The controller serial number, when known. */
  serialNumber?: string;
  /** Connection type in the vendor checklist. Newly created archives default to `sync`. */
  connectionType?: 'sync' | 'async';
  /** Auxiliary files such as monitor data. These are stored in the archive and never restored. */
  extraFiles?: ReadonlyMap<string, Buffer>;
}

type Fields = Record<string, unknown>;

function fields(value: unknown, name: string): Fields {
  if (value !== null && typeof value === 'object' && !Array.isArray(value)) return value as Fields;
  if (value === '') return {};
  throw new TypeError(`Invalid ${name}`);
}

function text(value: unknown, name: string): string {
  if (typeof value !== 'string') throw new TypeError(`Invalid ${name}`);
  return value;
}

function integer(value: unknown, name: string, minimum: number, maximum: number): number {
  const parsed = typeof value === 'string' && /^\d+$/u.test(value) ? Number(value) : value;
  if (
    typeof parsed !== 'number' ||
    !Number.isInteger(parsed) ||
    parsed < minimum ||
    parsed > maximum
  )
    throw new RangeError(`Invalid ${name}`);
  return parsed;
}

function list<T>(value: T | T[] | undefined): T[] {
  if (value === undefined) return [];
  return Array.isArray(value) ? value : [value];
}

function xml<T>(bytes: Buffer, root: string, parse: (document: Fields) => T): T {
  const source = bytes.toString('utf8');
  if (/<!DOCTYPE\s/iu.test(source) || XMLValidator.validate(source) !== true)
    throw new TypeError(`Invalid ${root} XML`);
  return parse(fields((parser.parse(source) as Fields)[root], root));
}

function encodeXml(root: string, value: Record<string, unknown>): Buffer {
  return Buffer.from(
    `<?xml version="1.0" encoding="utf-8"?>\n${builder.build({
      [root]: { ...xmlNamespaces, ...value },
    })}`,
  );
}

function readTarget(value: unknown): ReceivingCardTarget {
  const card = fields(value, 'ScanBoardPosition');
  return {
    sender: integer(card.SenderIndex, 'SenderIndex', 0, SystemAddress.SENDER_BROADCAST_ADDRESS - 1),
    port: integer(card.PortIndex, 'PortIndex', 0, SystemAddress.PORT_BROADCAST_ADDRESS - 1),
    receivingCard: integer(
      card.ScanBdIndex,
      'ScanBdIndex',
      0,
      SystemAddress.SCANBOARD_BROADCAST_ADDRESS - 1,
    ),
  };
}

function positions(value: unknown, name: string): ReceivingCardTarget[] {
  return list(fields(value, name).ScanBoardPosition).map(readTarget);
}

function writeTarget({ sender, port, receivingCard }: Readonly<ReceivingCardTarget>): Fields {
  assertReceivingCardTarget({ sender, port, receivingCard });
  return { SenderIndex: sender, PortIndex: port, ScanBdIndex: receivingCard };
}

/** @internal Shared key for zero-based physical addresses. */
export const oscfgTargetKey = (target: Readonly<ReceivingCardTarget>): string =>
  `${target.sender}_${target.port}_${target.receivingCard}`;

function fileKey(filename: string): string {
  if (!/^[^/\\:\p{Cc}]+\.rcfgx$/iu.test(filename) || filename.toLowerCase() === 'selfloader.rcfgx')
    throw new TypeError(`Invalid mapped RCFGX filename: ${filename}`);
  return filename.toLowerCase();
}

function mapFiles(bytes: Buffer, files: ReadonlyMap<string, Buffer>) {
  return xml(bytes, 'DirScannerPropertyGroup', ({ SucessScanMarkMap, ReadFail }) => {
    const dictionary = fields(SucessScanMarkMap, 'SucessScanMarkMap');
    const receivingCards = list(dictionary.item).map((value) => {
      const entry = fields(value, 'scrgxmap item');
      const filename = text(fields(entry.key, 'scrgxmap key').string, 'mapped RCFGX filename');
      const config = files.get(`${backup}${fileKey(filename)}`);
      if (!config) throw new TypeError(`Missing mapped RCFGX: ${filename}`);
      const targets = positions(
        fields(entry.value, 'scrgxmap value').ArrayOfScanBoardPosition,
        'ArrayOfScanBoardPosition',
      );
      return { filename, targets, config: decodeReceivingCardConfig(config) };
    });
    const readFailures = ReadFail === undefined ? [] : positions(ReadFail, 'ReadFail');
    return { receivingCards, readFailures };
  });
}

function validateAddressMap(
  groups: OscfgConfig['receivingCards'],
  failures: OscfgConfig['readFailures'],
) {
  const addresses = new Set<string>();
  const filenames = new Set<string>();
  for (const { filename, targets } of groups) {
    const name = fileKey(filename);
    if (filenames.has(name) || targets.length === 0)
      throw new TypeError(`Duplicate or empty RCFGX group: ${filename}`);
    filenames.add(name);
  }
  for (const target of [...groups.flatMap(({ targets }) => targets), ...failures]) {
    assertReceivingCardTarget(target);
    const address = oscfgTargetKey(target);
    if (addresses.has(address)) throw new TypeError(`Duplicate card address in OSCFG: ${address}`);
    addresses.add(address);
  }
}

function encodeMap(
  groups: OscfgConfig['receivingCards'],
  failures: OscfgConfig['readFailures'],
): Buffer {
  return encodeXml('DirScannerPropertyGroup', {
    ReadFail: { ScanBoardPosition: failures.map(writeTarget) },
    SucessScanMarkMap: {
      item: groups.map(({ filename, targets }) => ({
        key: { string: filename },
        value: {
          ArrayOfScanBoardPosition: {
            ...xmlNamespaces,
            ScanBoardPosition: targets.map(writeTarget),
          },
        },
      })),
    },
  });
}

function normalizeRedundancy(value: Fields): Required<SenderRedundancyInfo> {
  return Object.fromEntries(
    redundancyFields.map((field) => [field, integer(value[field], field, 1, 255)]),
  ) as Required<SenderRedundancyInfo>;
}

function decodeSender(bytes: Buffer): OscfgSenderConfig {
  return xml(bytes, 'SenderSaveConfig', ({ SenderType, SelectCOM, Redus }) => ({
    senderType: text(SenderType, 'SenderType'),
    ...(SelectCOM !== undefined && { connectionName: text(SelectCOM, 'SelectCOM') }),
    redundancy:
      Redus === undefined
        ? []
        : list(fields(Redus, 'Redus').SenderRedundancyInfo).map((item) =>
            normalizeRedundancy(fields(item, 'SenderRedundancyInfo')),
          ),
  }));
}

function encodeSender(sender: OscfgSenderConfig): Buffer {
  return encodeXml('SenderSaveConfig', {
    Redus: { SenderRedundancyInfo: sender.redundancy.map(normalizeRedundancy) },
    ...(sender.connectionName !== undefined && { SelectCOM: sender.connectionName }),
    SenderType: sender.senderType,
  });
}

function decodeVersion(bytes: Buffer): OscfgVersion {
  return xml(bytes, 'VersionConfig', (value) =>
    Object.fromEntries(
      versionFields.flatMap((field) =>
        value[field] === undefined ? [] : [[field, text(value[field], field)]],
      ),
    ),
  );
}

function normalizedName(name: string): string {
  const normalized = name.replaceAll('\\', '/');
  if (
    normalized.split('/').some((part) => !part || part === '.' || part === '..') ||
    /[:\p{Cc}]/u.test(normalized)
  )
    throw new TypeError(`Invalid OSCFG entry path: ${name}`);
  return normalized;
}

function readFiles(bytes: Buffer) {
  if (bytes.length > archiveLimit) throw new RangeError('OSCFG archive is too large');
  const files = new Map<string, Buffer>();
  const names = new Map<string, string>();
  let expandedSize = 0;
  for (const entry of new Zip(Buffer.from(bytes)).getEntries()) {
    if (entry.isDirectory) continue;
    const name = normalizedName(entry.entryName);
    const key = name.toLowerCase();
    if (files.has(key)) throw new TypeError(`Duplicate OSCFG entry: ${name}`);
    const { crc, size } = entry.header;
    if (!Number.isSafeInteger(size) || size < 0 || size > expandedLimit - expandedSize)
      throw new RangeError('OSCFG contents are too large');
    expandedSize += size;
    const data = entry.getData();
    if (data.length !== size || crc32(data) !== crc)
      throw new TypeError(`Invalid OSCFG entry size or CRC: ${name}`);
    files.set(key, data);
    names.set(key, name);
  }
  return { files, names };
}

const standardPaths = new Set([
  screenPath,
  senderPath,
  versionPath,
  selfloaderPath,
  mapPath,
  'fileinfo.json',
  'checklist.json',
]);
const savedMetadata = new WeakMap<OscfgConfig, { fileInfo: Fields; checklist: Fields }>();

function readJson(files: ReadonlyMap<string, Buffer>, name: string): Fields {
  const bytes = files.get(name);
  return bytes ? fields(JSON.parse(bytes.toString('utf8').replace(/^\uFEFF/u, '')), name) : {};
}

/** Decode a NovaLCT 5.9.4 OSCFG ZIP. Validate the map, SCR and each mapped RCFGX before use. */
export function decodeOscfg(bytes: Buffer): OscfgConfig {
  const { files, names } = readFiles(bytes);
  const screen = files.get(screenPath);
  const sender = files.get(senderPath);
  const version = files.get(versionPath);
  const selfloader = files.get(selfloaderPath);
  const mapping = files.get(mapPath);
  if (!screen && !sender && !mapping && !selfloader)
    throw new TypeError('OSCFG has no configuration files');
  const { receivingCards, readFailures } = mapping
    ? mapFiles(mapping, files)
    : { receivingCards: [], readFailures: [] };
  validateAddressMap(receivingCards, readFailures);
  const referenced = new Set(receivingCards.map(({ filename }) => `${backup}${fileKey(filename)}`));
  const extras = new Map(
    [...files]
      .filter(([key]) => !standardPaths.has(key) && !referenced.has(key))
      .map(([key, data]) => [names.get(key)!, data]),
  );
  const fileInfo = readJson(files, 'fileinfo.json');
  const checklist = readJson(files, 'checklist.json');
  const config: OscfgConfig = {
    screen: screen && decodeScreenConfig(screen),
    sender: sender && decodeSender(sender),
    version: version && decodeVersion(version),
    selfloader: selfloader && decodeReceivingCardConfig(selfloader),
    receivingCards,
    readFailures,
    serialNumber: typeof checklist.sn === 'string' ? checklist.sn : undefined,
    connectionType:
      checklist.type === 'sync' || checklist.type === 'async' ? checklist.type : undefined,
    extraFiles: extras,
  };
  savedMetadata.set(config, { fileInfo, checklist });
  return config;
}

/** Read an OSCFG file synchronously and decode its configuration from memory. */
export const loadOscfg = (pathname: string): OscfgConfig => decodeOscfg(fs.readFileSync(pathname));

/**
 * Encode an OSCFG ZIP with NovaLCT configuration filenames and address-map XML. Supply `screen`
 * for NovaLCT's restore dialog. The optional `selfloader` is stored for inspection without a target.
 * @see Nova.LCT.GigabitSystem.LEDScreenConfig.dll — DataExportor.SaveBackupFiles and SaveScreenParams
 */
export function encodeOscfg(config: OscfgConfig): Buffer {
  const { screen, sender, version, selfloader, receivingCards, readFailures } = config;
  if (!screen && !sender && !receivingCards.length && !readFailures.length && !selfloader)
    throw new TypeError('OSCFG has no configuration files');
  validateAddressMap(receivingCards, readFailures);
  const files = new Map<string, Buffer>();
  if (screen) files.set(screenPath, encodeScreenConfig(screen));
  if (sender) files.set(senderPath, encodeSender(sender));
  if (version) files.set(versionPath, encodeXml('VersionConfig', version));
  if (selfloader) files.set(selfloaderPath, selfloader.encode());
  for (const group of receivingCards)
    files.set(`${backup}${group.filename}`, group.config.encode());
  if (receivingCards.length || readFailures.length)
    files.set(mapPath, encodeMap(receivingCards, readFailures));

  const usedNames = new Set([...files.keys()].map((name) => name.toLowerCase()));
  for (const [pathname, data] of config.extraFiles ?? []) {
    const name = normalizedName(pathname);
    const key = name.toLowerCase();
    if (standardPaths.has(key) || usedNames.has(key))
      throw new TypeError(`Duplicate OSCFG entry: ${name}`);
    files.set(name, data);
    usedNames.add(key);
  }
  const { fileInfo, checklist } = savedMetadata.get(config) ?? {};
  files.set(
    'fileinfo.json',
    Buffer.from(
      JSON.stringify({
        ...fileInfo,
        screen: (screen?.screens.length ?? 0) > 0,
        rcfgx: Boolean(selfloader || receivingCards.length),
        rude: (sender?.redundancy.length ?? 0) > 0,
        version: Boolean(version),
      }),
    ),
  );
  const listFiles = (folder: string) =>
    [...files.keys()].flatMap((name) =>
      path.posix.dirname(name) === folder ? [path.posix.basename(name)] : [],
    );
  files.set(
    'checklist.json',
    Buffer.from(
      JSON.stringify({
        ...checklist,
        sn: config.serialNumber ?? '',
        type: config.connectionType ?? 'sync',
        time: checklist?.time ?? (Date.now() + 11_644_473_600_000) * 10,
        backup: listFiles('backup'),
        monitor: listFiles('monitor'),
      }),
    ),
  );
  const zip = new Zip({ noSort: true });
  let total = 0;
  for (const [name, data] of files) {
    total += data.length;
    if (total > expandedLimit) throw new RangeError('OSCFG contents are too large');
    zip.addFile(name, data);
  }
  const bytes = zip.toBuffer();
  if (bytes.length > archiveLimit) throw new RangeError('OSCFG archive is too large');
  return bytes;
}

/** Encode and atomically replace an OSCFG file in the existing destination directory. */
export const saveOscfg = (pathname: string, config: OscfgConfig): void =>
  writeConfigFile(pathname, encodeOscfg(config));
