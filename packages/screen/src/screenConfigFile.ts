import fs from 'node:fs';
import { isDeepStrictEqual } from 'node:util';

import type { GraphicsDVIPortInfo } from '@novastar/native/GraphicsDVIPortInfo';
import type { SenderModulationInfo } from '@novastar/native/SenderModulationInfo';

import { decodeGraphicsDVIPortInfo, DVIInfo } from './DVIInfo';
import { DviScreenConfigInfo, DviScreenInfoFlag } from './DviScreenConfigInfo';
import {
  decodeModulationInfo,
  encodeModulationInfo,
  ModulationInfoHeader,
  SenderModulationFlag,
} from './ModulationInfo';
import { decodeScreenAdjustInfo, encodeScreenAdjustInfo } from './ScreenAdjustInfo';
import { decodeScreenInfo, encodeScreenInfo, ScreenInfo } from './ScreenInfo';
import { crc16 } from './common';
import { writeConfigFile } from './writeConfigFile';

const source = Symbol('SCR file sections');
type Sections = { header: Buffer; dvi: Buffer; screen: Buffer; adjust: Buffer; modulation: Buffer };

/** A NovaLCT .scr topology with graphics input, screen layout and optional sender modulation. */
export type ScrConfig = ScreenInfo & {
  dviVersion: number;
  dviInfo: GraphicsDVIPortInfo;
  modulations?: Required<SenderModulationInfo>[];
  /** Bytes following the recognized sections. These are retained when the configuration is saved. */
  trailingData?: Buffer;
  [source]?: Sections;
};

/**
 * Decode the DSCI bytes from a .scr file or the ScreenCfgInfo field of a system configuration.
 * @see Nova.LCT.GigabitSystem.CommonInfoAccessor.dll — SoftWareSpaceAnalyser.ArrayToDviScreenInfo
 */
export function decodeScreenConfig(buffer: Buffer): ScrConfig {
  if (buffer.length < DviScreenConfigInfo.baseSize) throw new RangeError('Truncated DSCI header');
  const bytes = Buffer.from(buffer);
  const header = new DviScreenConfigInfo(bytes);
  if (bytes.toString('latin1', 0, 4) !== DviScreenInfoFlag)
    throw new TypeError('Invalid DSCI header');
  const start = DviScreenConfigInfo.baseSize;
  const screenStart = start + header.dviInfoLength;
  const adjustStart = screenStart + header.screenInfoLength;
  const tailStart = adjustStart + header.adjustInfoLength;
  if (tailStart > bytes.length) throw new RangeError('Invalid DSCI section length');
  if (crc16(bytes.subarray(6, adjustStart), 0) !== header.crc)
    throw new TypeError('Invalid DSCI CRC');
  const dvi = bytes.subarray(start, screenStart);
  const screen = bytes.subarray(screenStart, adjustStart);
  const adjust = bytes.subarray(adjustStart, tailStart);
  const [dviInfo, dviVersion] = decodeGraphicsDVIPortInfo(dvi);
  const screenInfo = decodeScreenInfo(screen);
  const params = decodeScreenAdjustInfo(adjust);
  if (adjust.length && params.length !== screenInfo.screens.length)
    throw new Error('Invalid adjustment count');
  params.forEach((value, i) => {
    screenInfo.screens[i].ScrAdjustParams = value;
  });
  let tail = bytes.subarray(tailStart);
  let modulation = Buffer.alloc(0) as Buffer;
  let modulations: ScrConfig['modulations'];
  if (tail.toString('ascii', 0, 4) === SenderModulationFlag) {
    if (tail.length < ModulationInfoHeader.baseSize)
      throw new RangeError('Truncated modulation header');
    const size = ModulationInfoHeader.baseSize + tail.readUInt16LE(8);
    if (size > tail.length) throw new RangeError('Truncated modulation data');
    modulation = tail.subarray(0, size);
    modulations = decodeModulationInfo(modulation);
    tail = tail.subarray(size);
  }
  return {
    ...screenInfo,
    dviVersion,
    dviInfo,
    ...(modulations && { modulations }),
    ...(tail.length && { trailingData: tail }),
    [source]: { header: bytes.subarray(0, start), dvi, screen, adjust, modulation },
  };
}

/**
 * Read a .scr file synchronously. The returned object can be edited and passed to saveScreenConfig.
 * @see Nova.LCT.GigabitSystem.CommonInfoAccessor.dll — ScreenInfoAccessor.LoadDviScreenInfoFromFile
 */
export function loadScreenConfig(pathname: string): ScrConfig {
  return decodeScreenConfig(fs.readFileSync(pathname));
}

/**
 * Encode a .scr topology and update its section lengths and checksums. Decoded files retain reserved bytes.
 * @see Nova.LCT.GigabitSystem.CommonInfoAccessor.dll — SoftWareSpaceAnalyser.DviScreenInfoToArray
 */
export function encodeScreenConfig(config: ScrConfig): Buffer {
  const saved = config[source];
  const dvi = saved ? Buffer.from(saved.dvi) : Buffer.alloc(128);
  const dviFields = new DVIInfo(dvi);
  Object.assign(dviFields, config.dviInfo);
  dviFields.version = config.dviVersion;
  dviFields.crc = crc16(dvi.subarray(4), 0);
  const oldInfo = saved && decodeScreenInfo(saved.screen);
  const stripAdjust = ({ ScrAdjustParams, ...rest }: ScreenInfo['screens'][number]) => rest;
  const sameLayout =
    oldInfo &&
    oldInfo.version === config.version &&
    isDeepStrictEqual(oldInfo.dviExtends, config.dviExtends) &&
    isDeepStrictEqual(oldInfo.screens.map(stripAdjust), config.screens.map(stripAdjust));
  const screen = saved && sameLayout ? saved.screen : encodeScreenInfo(config);
  const params = config.screens.map((item) => item.ScrAdjustParams);
  const oldParams = saved && decodeScreenAdjustInfo(saved.adjust);
  const adjust =
    saved &&
    (isDeepStrictEqual(params, oldParams) ||
      (!saved.adjust.length && params.every((item) => !item)))
      ? saved.adjust
      : encodeScreenAdjustInfo(params, saved?.adjust);
  let modulation = Buffer.alloc(0) as Buffer;
  if (config.modulations) {
    if (
      saved?.modulation.length &&
      isDeepStrictEqual(config.modulations, decodeModulationInfo(saved.modulation))
    ) {
      modulation = saved.modulation;
    } else {
      modulation = encodeModulationInfo(config.modulations, saved?.modulation);
    }
  }
  const header = saved ? Buffer.from(saved.header) : Buffer.alloc(DviScreenConfigInfo.baseSize);
  const fields = new DviScreenConfigInfo(header);
  header.write(DviScreenInfoFlag, 'ascii');
  fields.dviInfoLength = dvi.length;
  fields.screenInfoLength = screen.length;
  fields.adjustInfoLength = adjust.length;
  const result = Buffer.concat([
    header,
    dvi,
    screen,
    adjust,
    modulation,
    config.trailingData ?? Buffer.alloc(0),
  ]);
  result.writeUInt16LE(crc16(result.subarray(6, header.length + dvi.length + screen.length), 0), 4);
  return result;
}

/**
 * Write the encoded .scr file synchronously. Encoding completes before the destination is opened.
 * @see Nova.LCT.GigabitSystem.CommonInfoAccessor.dll — ScreenInfoAccessor.SaveDviScreenInfoToFile
 */
export function saveScreenConfig(pathname: string, config: ScrConfig): void {
  writeConfigFile(pathname, encodeScreenConfig(config));
}
