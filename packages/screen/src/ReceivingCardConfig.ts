// cspell:ignore Readback
import fs from 'node:fs';
import path from 'node:path';
import { crc32 } from 'node:zlib';

import { ScanBoardProperty } from '@novastar/native/ScanBoardProperty';
import Zip from 'adm-zip';

import { ConfigXml, encodeNewConfigXml, encodeObservedConfigXml } from './ConfigXml';
import type { ReceivingCardReadbackProperty } from './ReceivingCardPropertyReadback';
import type { SendParam } from './ScanBdRecordNoSendParams';
import { decodeScannerBinData } from './ScannerBinData';
import { writeConfigFile } from './writeConfigFile';

// cspell:ignore Bord Borad

const archiveLimit = 64 * 1024 * 1024;
const expandedLimit = 128 * 1024 * 1024;
// NovaLCT uses this BIN placeholder when exporting an XML-only configuration.
const noRccb = Buffer.alloc(2);

export interface ReceivingCardConfigSaveOptions {
  /** Replace the original RCCB with the NovaLCT XML-only marker so edited properties can be saved. */
  discardBinary?: boolean;
}

/**
 * A receiving-card configuration decoded from an RCFGX archive.
 * @see `Nova.LCT.GigabitSystem.LEDScreenConfig.dll`, `RcfgxOperation.GetScanBordInfo`.
 */
export class ReceivingCardConfig {
  /** Native receiving-card properties. These can be edited in place for XML-only export. */
  readonly property: ScanBoardProperty;
  readonly #bytes: Buffer;
  readonly #xmlEntry: string;
  readonly #binEntry?: string;
  readonly #rccb?: Buffer;
  readonly #xml: ConfigXml<typeof ScanBoardProperty>;

  private constructor(
    bytes: Buffer,
    xmlEntry: string,
    xml: ConfigXml<typeof ScanBoardProperty>,
    binEntry?: string,
    rccb?: Buffer,
  ) {
    this.property = xml.value;
    this.#bytes = bytes;
    this.#xmlEntry = xmlEntry;
    this.#xml = xml;
    this.#binEntry = binEntry;
    this.#rccb = rccb;
  }

  /** A defensive RCCB copy, available only while its paired XML properties are unchanged. */
  get binary(): Buffer | undefined {
    if (!this.#rccb) return undefined;
    this.#assertUnchanged();
    return Buffer.from(this.#rccb);
  }

  /**
   * Create an XML-only RCFGX from a receiving-card property model, for example from `SacnBdProp`
   * in a system configuration. `basename` is the base filename for the two archive entries.
   * The BIN contains the NovaLCT XML-only marker, so the resulting file has no sendable records.
   * @see `Nova.LCT.GigabitSystem.LEDScreenConfig.dll`, `RcfgxOperation.SaveScanProToFile`.
   */
  static fromProperty(property: ScanBoardProperty, basename = 'receiver'): ReceivingCardConfig {
    if (!basename || /[<>:"/\\|?*\p{Cc}]/u.test(basename) || /[. ]$/u.test(basename)) {
      throw new TypeError('Invalid RCFGX base filename');
    }
    const zip = new Zip({ noSort: true });
    zip.addFile(`${basename}.xml`, encodeNewConfigXml(ScanBoardProperty, property, []));
    zip.addFile(`${basename}.bin`, noRccb);
    return ReceivingCardConfig.decode(zip.toBuffer());
  }

  /**
   * Decode an RCFGX archive after validating its ZIP entries and any embedded RCCB.
   * Accepts up to 64 MiB of ZIP data and 128 MiB of expanded file data.
   * @see `Nova.LCT.GigabitSystem.LEDScreenConfig.dll`, `RcfgxOperation.GetScanBordInfo`.
   */
  static decode(buffer: Buffer): ReceivingCardConfig {
    if (buffer.length > archiveLimit) throw new RangeError('RCFGX archive is too large');
    const bytes = Buffer.from(buffer);
    const zip = new Zip(bytes);
    const files = new Map<string, Buffer>();
    const entries = zip.getEntries().filter((entry) => !entry.isDirectory);
    let expandedSize = 0;
    for (const entry of entries) {
      if (files.has(entry.entryName))
        throw new TypeError(`Duplicate RCFGX entry: ${entry.entryName}`);
      const { crc, size } = entry.header;
      if (!Number.isSafeInteger(size) || size < 0 || size > expandedLimit - expandedSize) {
        throw new RangeError('RCFGX contents are too large');
      }
      expandedSize += size;
      const data = entry.getData();
      if (data.length !== size || crc32(data) !== crc) {
        throw new TypeError(`Invalid RCFGX entry size or CRC: ${entry.entryName}`);
      }
      files.set(entry.entryName, data);
    }

    const xmlFiles = [...files].filter(([name]) => /\.xml$/iu.test(name));
    const xmlCandidates: { name: string; xml: ConfigXml<typeof ScanBoardProperty> }[] = [];
    for (const [name, data] of xmlFiles) {
      try {
        xmlCandidates.push({ name, xml: new ConfigXml(ScanBoardProperty, data) });
      } catch (error) {
        if (xmlFiles.length === 1) throw error;
      }
    }
    if (xmlCandidates.length !== 1) {
      throw new TypeError('Expected exactly one ScanBoardProperty XML entry in RCFGX');
    }
    const [{ name: xmlEntry, xml }] = xmlCandidates;
    const stem = xmlEntry.slice(0, -4).toLowerCase();
    const binNames = [...files.keys()].filter((name) => /\.bin$/iu.test(name));
    const paired = binNames.filter((name) => name.slice(0, -4).toLowerCase() === stem);
    if (paired.length > 1) throw new TypeError('Ambiguous RCFGX BIN entry');
    const binEntry =
      paired[0] ?? (files.size === 2 && binNames.length === 1 ? binNames[0] : undefined);
    const binData = binEntry ? files.get(binEntry) : undefined;
    const rccb = binData && !binData.equals(noRccb) ? binData : undefined;
    if (rccb) decodeScannerBinData(rccb);
    return new ReceivingCardConfig(bytes, xmlEntry, xml, binEntry, rccb);
  }

  /**
   * Encode the archive, rejecting an edited XML and stale RCCB pair by default.
   * @see `Nova.LCT.GigabitSystem.LEDScreenConfig.dll`, `BackUpFileSaver.SaveScanProToFile`.
   * @see `Nova.LCT.GigabitSystem.LEDScreenConfig.dll`, `RcfgxOperation.SaveScanProToFile` for XML-only export.
   */
  encode({ discardBinary = false }: ReceivingCardConfigSaveOptions = {}): Buffer {
    const edited = this.#xml.hasChanged(this.property);
    if (edited && this.#rccb && !discardBinary) {
      throw new TypeError(
        'Receiving-card properties changed; use discardBinary for XML-only export',
      );
    }
    if (!edited && (!discardBinary || !this.#rccb)) return Buffer.from(this.#bytes);

    const zip = new Zip(Buffer.from(this.#bytes), { noSort: true });
    if (edited) zip.updateFile(this.#xmlEntry, this.#xml.encode(this.property));
    if (discardBinary && this.#binEntry) zip.updateFile(this.#binEntry, noRccb);
    if (!this.#binEntry) {
      const xmlEntry = path.posix.parse(this.#xmlEntry);
      zip.addFile(path.posix.join(xmlEntry.dir, `${xmlEntry.name}.bin`), noRccb);
    }
    return zip.toBuffer();
  }

  #assertUnchanged(): void {
    if (this.#xml.hasChanged(this.property)) {
      throw new TypeError('Receiving-card properties changed; the original RCCB cannot be applied');
    }
  }

  /**
   * Return fresh register data for unchanged XML paired with a validated RCCB.
   * @see `Nova.LCT.GigabitSystem.LEDConfigAccessor.dll`, `ScanBoradParamAccessor.SendConfigArray`.
   */
  getParameters(): SendParam[] {
    this.#assertUnchanged();
    if (!this.#rccb) throw new TypeError('RCFGX does not contain sendable RCCB data');
    const parameters = decodeScannerBinData(this.#rccb);
    if (!parameters.some(({ data }) => data.length)) {
      throw new TypeError('RCFGX does not contain sendable RCCB data');
    }
    return parameters;
  }
}

/**
 * Decode a NovaLCT `.rcfgx` archive from memory.
 * @see `Nova.LCT.GigabitSystem.LEDScreenConfig.dll`, `RcfgxOperation.GetScanBordInfo`.
 */
export const decodeReceivingCardConfig = (buffer: Buffer): ReceivingCardConfig =>
  ReceivingCardConfig.decode(buffer);

/**
 * Load a NovaLCT `.rcfgx` file for inspection, editing, or validated register writes.
 * @see `Nova.LCT.GigabitSystem.LEDScreenConfig.dll`, `RcfgxOperation.GetScanBordInfo`.
 */
export const loadReceivingCardConfig = (pathname: string): ReceivingCardConfig =>
  decodeReceivingCardConfig(fs.readFileSync(pathname));

/**
 * Encode the original or edited RCFGX. Use `discardBinary` to export edited properties as XML-only.
 * @see `Nova.LCT.GigabitSystem.LEDScreenConfig.dll`, `RcfgxOperation.SaveScanProToFile`.
 */
export const encodeReceivingCardConfig = (
  config: ReceivingCardConfig,
  options?: ReceivingCardConfigSaveOptions,
): Buffer => config.encode(options);

/**
 * Encode and write an RCFGX file, with an explicit XML-only option for edited properties.
 * @see `Nova.LCT.GigabitSystem.LEDScreenConfig.dll`, `BackUpFileSaver.SaveScanProToFile`.
 */
export const saveReceivingCardConfig = (
  pathname: string,
  config: ReceivingCardConfig,
  options?: ReceivingCardConfigSaveOptions,
): void => {
  writeConfigFile(pathname, encodeReceivingCardConfig(config, options));
};

/**
 * Extract validated RCCB records. Files without RCCB or with edits to their XML cannot be sent.
 * @see `Nova.LCT.GigabitSystem.LEDConfigAccessor.dll`, `ScanBoradParamAccessor.SendConfigArray`.
 */
export const getReceivingCardParameters = (config: ReceivingCardConfig): SendParam[] =>
  config.getParameters();

/** Pair the XML fields actually recognized by the reader with the RCCB built from that same capture. */
export function configFromReadback(
  fields: ReceivingCardReadbackProperty,
  records: Buffer,
): ReceivingCardConfig {
  const zip = new Zip({ noSort: true });
  zip.addFile('receiver.xml', encodeObservedConfigXml(ScanBoardProperty, fields));
  zip.addFile('receiver.bin', records);
  return ReceivingCardConfig.decode(zip.toBuffer());
}
