// cspell:ignore Readback
import fs from 'node:fs';
import path from 'node:path';
import { crc32 } from 'node:zlib';

import { ScanBoardProperty } from '@novastar/native/ScanBoardProperty';
import Zip from 'adm-zip';

import { ConfigXml, encodeNewConfigXml, encodeObservedConfigXml } from './ConfigXml';
import { compileRcfgxEdits, isBrightnessField } from './RcfgxCompiler';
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
  /** Editable native model. A paired ICN2053 RCCB can compile six byte-valued brightness settings. */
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

  /**
   * Fresh sendable RCCB bytes, including supported edits. Returns undefined for XML-only files.
   * Unsupported edits to a paired configuration throw before any hardware access.
   */
  get binary(): Buffer | undefined {
    if (!this.#rccb) return undefined;
    if (!this.#xml.hasChanged(this.property)) return Buffer.from(this.#rccb);
    return compileRcfgxEdits(this.#xml.originalValue(), this.property, this.#rccb);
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
   * Encode the original or edited RCFGX archive. With a paired ICN2053 RCCB, supported changes
   * to Brightness, RedBright, GreenBright, BlueBright, VRedBright and RealBrightnessOf2053 are
   * compiled into the BIN. Each accepts an integer from 0 to 255. Unchanged files round-trip
   * byte for byte. Set discardBinary to export any valid native XML model with the XML-only marker.
   * @see `Nova.LCT.GigabitSystem.LEDScreenConfig.dll`, `BackUpFileSaver.SaveScanProToFile`.
   * @see `Nova.LCT.GigabitSystem.LEDScreenConfig.dll`, `RcfgxOperation.SaveScanProToFile` for XML-only export.
   */
  encode({ discardBinary = false }: ReceivingCardConfigSaveOptions = {}): Buffer {
    if (!this.#xml.hasChanged(this.property) && (!discardBinary || !this.#rccb))
      return Buffer.from(this.#bytes);
    return this.#encodeArchive(discardBinary ? noRccb : (this.binary ?? noRccb));
  }

  #encodeArchive(binary: Buffer): Buffer {
    const zip = new Zip(Buffer.from(this.#bytes), { noSort: true });
    if (this.#xml.hasChanged(this.property))
      zip.updateFile(this.#xmlEntry, this.#xml.encode(this.property));
    if (this.#binEntry) zip.updateFile(this.#binEntry, binary);
    else {
      const xmlEntry = path.posix.parse(this.#xmlEntry);
      zip.addFile(path.posix.join(xmlEntry.dir, `${xmlEntry.name}.bin`), binary);
    }
    return zip.toBuffer();
  }

  /**
   * Create an independent sendable configuration from this file and its current model.
   * Paired files use their own RCCB. XML-only files require their unchanged original ICN2053
   * configuration as baseline. Source XML outside the six supported brightness settings must
   * match, including vendor extensions. The returned archive retains this file's additional
   * entries and XML representation. Performs no hardware I/O and leaves both inputs untouched.
   * @see Nova.LCT.GigabitSystem.LEDConfigAccessor.dll — ScannerPropertyWriterNew.SendParametersToAllScanBd
   * @see Nova.LCT.GigabitSystem.LEDScreenConfig.dll — ScannerRcfgxDataSaver.GetScannerBinData
   */
  compile(baseline?: ReceivingCardConfig): ReceivingCardConfig {
    let encoded: Buffer;
    if (this.#rccb) {
      if (baseline && baseline !== this) throw new TypeError('Paired RCFGX already has a baseline');
      encoded = this.encode();
    } else {
      if (!baseline || !baseline.#rccb || baseline.#xml.hasChanged(baseline.property))
        throw new TypeError('XML-only RCFGX compilation requires an unchanged paired baseline');
      if (!this.#xml.matchesSourceExcept(baseline.#xml, isBrightnessField))
        throw new TypeError('XML-only RCFGX does not match the baseline source XML');
      const binary = compileRcfgxEdits(baseline.property, this.property, baseline.#rccb);
      encoded = this.#encodeArchive(binary);
    }
    const result = ReceivingCardConfig.decode(encoded);
    result.getParameters();
    return result;
  }

  /**
   * Return independent RCCB records in hardware send order. A paired ICN2053 file can compile
   * supported brightness edits. XML-only files require compilation with a matching paired baseline.
   * @see `Nova.LCT.GigabitSystem.LEDConfigAccessor.dll`, `ScanBoradParamAccessor.SendConfigArray`.
   */
  getParameters(): SendParam[] {
    const binary = this.binary;
    if (!binary) throw new TypeError('RCFGX does not contain sendable RCCB data');
    const parameters = decodeScannerBinData(binary);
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
 * Compile the current model into an independent sendable RCFGX. A paired file uses its own
 * records. An XML-only file requires its unchanged original paired ICN2053 baseline. Performs no I/O.
 * @see ReceivingCardConfig.compile
 */
export const compileReceivingCardConfig = (
  config: ReceivingCardConfig,
  baseline?: ReceivingCardConfig,
): ReceivingCardConfig => config.compile(baseline);

/**
 * Extract validated RCCB records, including compiled brightness edits in paired ICN2053 files.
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
