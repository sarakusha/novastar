import { LEDDisplyTypeEnum } from '@novastar/native/LEDDisplyType';
import ScreenInfoRelativeAddress from '@novastar/native/ScreenInfoRelativeAddress';
import type { ScanBoardRegionInfo } from '@novastar/native/ScanBoardRegionInfo';
import { isDeepStrictEqual } from 'node:util';

import { ComplexRegionInfo } from './ComplexRegionInfo';
import { ComplexScreen, decodeComplexLEDDisplayInfo } from './ComplexScreen';
import { PortInfo } from './PortInfo';
import { RegionInfo } from './RegionInfo';
import { decodeSimpleLEDDisplayInfo, SimpleSingleScreen } from './SimpleSingleScreen';
import { decodeStandardLEDDisplayInfo, StandardScreen } from './StandardScreen';
import { crc16, isComplexScreen, isSimpleScreen, isStandardScreen, LEDDisplayInfo } from './common';

const tableOffset = ScreenInfoRelativeAddress.SCREEN_HEADERINFO_SCREENLENINFOADDR;
const currentVersion = 1006;
const extensionPointer = 28;
const source = Symbol('SCR screen section');
const recordSource = Symbol('SCR screen record');
type Point = { x: number; y: number };

export type DVI1600Info = { si: number; t?: number; cd?: string } & Record<
  `x${1 | 2 | 3 | 4}` | `y${1 | 2 | 3 | 4}`,
  number
>;
type ScreenRecord = LEDDisplayInfo & {
  [recordSource]?: { suffix: Buffer; extension?: DVI1600Info };
};
export type ScreenInfo = {
  screens: LEDDisplayInfo[];
  version: number;
  dviExtends?: DVI1600Info | DVI1600Info[];
  [source]?: {
    header: Buffer;
    beforeExtension: Buffer;
    extension: Buffer;
    afterExtension: Buffer;
    dviState: string;
  };
};

function dviState(screens: LEDDisplayInfo[]): string {
  return JSON.stringify(
    screens.map((screen) => {
      if (isSimpleScreen(screen)) return screen.Type;
      return [
        screen.Type,
        screen.DVIOffest,
        isComplexScreen(screen) && screen.ScanBoardRegionInfoList.map((region) => region.DVIIndex),
      ];
    }),
  );
}

function regionSize(version: number): number {
  return version === 1003 || version === currentVersion
    ? RegionInfo.baseSize
    : ComplexRegionInfo.baseSize;
}

function readRecord(bytes: Buffer, version: number): ScreenRecord {
  let screen: LEDDisplayInfo;
  let length: number;
  switch (bytes.readUInt8(0)) {
    case LEDDisplyTypeEnum.SimpleSingleType:
      length =
        SimpleSingleScreen.baseSize + bytes.readUInt8(7) * bytes.readUInt8(8) * PortInfo.baseSize;
      if (bytes.length < length) throw new RangeError('Truncated simple screen');
      screen = decodeSimpleLEDDisplayInfo(bytes.subarray(0, length));
      break;
    case LEDDisplyTypeEnum.StandardType: {
      const count = bytes.readUInt16LE(6) * bytes.readUInt16LE(8);
      const size = regionSize(version);
      length = StandardScreen.baseSize + count * size;
      if (bytes.length < length) throw new RangeError('Truncated standard screen');
      let record = bytes.subarray(0, length);
      if (size === ComplexRegionInfo.baseSize) {
        const expanded = Buffer.alloc(StandardScreen.baseSize + count * RegionInfo.baseSize, 255);
        record.copy(expanded, 0, 0, StandardScreen.baseSize);
        for (let i = 0; i < count; i += 1) {
          const start = StandardScreen.baseSize + i * size;
          record.copy(
            expanded,
            StandardScreen.baseSize + i * RegionInfo.baseSize,
            start,
            start + size,
          );
        }
        record = expanded;
      }
      screen = decodeStandardLEDDisplayInfo(record);
      for (const region of screen.ScannerRegionList) {
        region.ColIndexInScreen = region.XInPort as ScanBoardRegionInfo['ColIndexInScreen'];
        region.RowIndexInScreen = region.YInPort as ScanBoardRegionInfo['RowIndexInScreen'];
      }
      break;
    }
    case LEDDisplyTypeEnum.ComplexType:
      length = ComplexScreen.baseSize + bytes.readUInt32LE(2) * ComplexRegionInfo.baseSize;
      if (bytes.length < length) throw new RangeError('Truncated complex screen');
      screen = decodeComplexLEDDisplayInfo(bytes.subarray(0, length));
      break;
    default:
      throw new TypeError('Invalid LED display type');
  }
  return Object.assign(screen, { [recordSource]: { suffix: bytes.subarray(length) } });
}

function extensionOffsets(entry: DVI1600Info): Record<number, Point> {
  const result: Record<number, Point> = {};
  for (const n of [1, 2, 3, 4] as const) {
    result[n] = { x: entry[`x${n}`] ?? 0, y: entry[`y${n}`] ?? 0 };
  }
  return result;
}

export function decodeScreenInfo(data: Buffer): ScreenInfo {
  if (data.length < tableOffset) throw new RangeError('Truncated screen header');
  if (crc16(data.subarray(4), 0) !== data.readUInt16LE(2))
    throw new Error('Invalid screen info crc');
  const version = data.readUInt16LE(0);
  const count = data[132];
  let pos = tableOffset + 4 * count;
  if (pos > data.length) throw new RangeError('Truncated screen length table');
  const screens: ScreenRecord[] = [];
  for (let i = 0; i < count; i += 1) {
    const length = data.readUInt32LE(tableOffset + 4 * i);
    if (!length || pos + length > data.length) throw new RangeError('Invalid screen record length');
    screens.push(readRecord(data.subarray(pos, pos + length), version));
    pos += length;
  }
  const pointer = version === currentVersion ? data.readUInt32LE(extensionPointer) : data.length;
  if (pointer < pos || pointer > data.length)
    throw new RangeError('Invalid DVI extension position');
  let end = pointer;
  let dviExtends: DVI1600Info[] | undefined;
  if (version === currentVersion && pointer < data.length) {
    end = pointer + 2 + data.readUInt16LE(pointer);
    if (end > data.length) throw new RangeError('Truncated DVI extension');
    const entries = JSON.parse(data.toString('utf8', pointer + 2, end));
    if (!Array.isArray(entries)) throw new TypeError('Invalid DVI extension list');
    dviExtends = entries;
    let standard = 0;
    let complex = 0;
    const standardEntries = entries.filter((entry) => entry && entry.t !== 1);
    const complexEntries = entries.filter((entry) => entry?.t === 1);
    for (const screen of screens) {
      if (isSimpleScreen(screen)) continue;
      const isComplex = isComplexScreen(screen);
      const entry = isComplex ? complexEntries[complex++] : standardEntries[standard++];
      if (!entry) continue;
      screen.DVIOffest = extensionOffsets(entry);
      const saved = screen[recordSource];
      if (saved) saved.extension = entry;
      if (isComplex && typeof entry.cd === 'string') {
        const ids = Buffer.from(entry.cd, 'base64');
        if (ids.length === screen.ScanBoardRegionInfoList.length) {
          screen.ScanBoardRegionInfoList.forEach((region, i) => {
            if (ids[i] >= 1 && ids[i] <= 4) region.DVIIndex = ids[i] as typeof region.DVIIndex;
          });
        }
      }
    }
  } else if (version === 1003) {
    for (const screen of screens.filter(isStandardScreen)) {
      screen.DVIOffest = Object.fromEntries(
        [1, 2, 3, 4].map((n) => [
          n,
          { x: data.readUInt16LE(10 + (n - 1) * 4), y: data.readUInt16LE(12 + (n - 1) * 4) },
        ]),
      );
    }
  }
  return {
    version,
    screens,
    dviExtends,
    [source]: {
      dviState: dviState(screens),
      header: data.subarray(0, tableOffset),
      beforeExtension: data.subarray(pos, pointer),
      extension: data.subarray(pointer, end),
      afterExtension: data.subarray(end),
    },
  };
}

function encodeRegion(region: ScanBoardRegionInfo, standard: boolean, version: number): Buffer {
  const data = Buffer.alloc(standard ? regionSize(version) : ComplexRegionInfo.baseSize);
  const fields = new ComplexRegionInfo(data);
  fields.SenderIndex = region.SenderIndex ?? 0;
  fields.PortIndex = region.PortIndex ?? 0;
  fields.ConnectIndex = region.ConnectIndex ?? 0;
  fields.X = region.X ?? 0;
  fields.Y = region.Y ?? 0;
  fields.XInPort = (standard ? region.ColIndexInScreen : undefined) ?? region.XInPort ?? 0;
  fields.YInPort = (standard ? region.RowIndexInScreen : undefined) ?? region.YInPort ?? 0;
  fields.Width = region.Width;
  fields.Height = region.Height;
  if (data.length === RegionInfo.baseSize) data.writeUInt8(region.DVIIndex, 16);
  return data;
}

function encodeRecord(screen: ScreenRecord, version: number): Buffer {
  let parts: Buffer[];
  if (isSimpleScreen(screen)) {
    const { PortScanBdInfoList, ...fields } = screen;
    if ((screen.PortCols ?? 0) * (screen.PortRows ?? 0) !== PortScanBdInfoList.length)
      throw new RangeError('Simple screen port count does not match dimensions');
    const header = new SimpleSingleScreen();
    Object.assign(header, fields);
    parts = [
      SimpleSingleScreen.raw(header),
      ...PortScanBdInfoList.map((port) => PortInfo.raw(Object.assign(new PortInfo(), port))),
    ];
  } else if (isStandardScreen(screen)) {
    const { ScannerRegionList, ...fields } = screen;
    if (screen.ScanBoardCols * screen.ScanBoardRows !== ScannerRegionList.length)
      throw new RangeError('Standard screen receiver count does not match dimensions');
    const header = new StandardScreen();
    Object.assign(header, fields);
    parts = [
      StandardScreen.raw(header),
      ...ScannerRegionList.map((region) => encodeRegion(region, true, version)),
    ];
  } else if (isComplexScreen(screen)) {
    const header = new ComplexScreen();
    header.Type = LEDDisplyTypeEnum.ComplexType;
    header.VirtualMode = screen.VirtualMode ?? 0;
    header.ScannerCount = screen.ScanBoardRegionInfoList.length;
    parts = [
      ComplexScreen.raw(header),
      ...screen.ScanBoardRegionInfoList.map((region) => encodeRegion(region, false, version)),
    ];
  } else throw new TypeError('Invalid LED display type');
  if (screen[recordSource]) parts.push(screen[recordSource].suffix);
  return Buffer.concat(parts);
}

function extensionEntry(screen: ScreenRecord, index: number, entry?: DVI1600Info): DVI1600Info {
  const result = { ...entry, si: index } as DVI1600Info;
  if (isSimpleScreen(screen)) throw new TypeError('Simple screen has no DVI extension');
  if (isComplexScreen(screen)) {
    result.t = 1;
    const ids = screen.ScanBoardRegionInfoList.map((region) => region.DVIIndex);
    const savedIds = entry?.cd && Buffer.from(entry.cd, 'base64');
    if (
      !savedIds ||
      savedIds.length !== ids.length ||
      ids.some((id, i) => id !== (savedIds[i] >= 1 && savedIds[i] <= 4 ? savedIds[i] : 255))
    )
      result.cd = Buffer.from(ids).toString('base64');
  }
  for (const n of [1, 2, 3, 4] as const) {
    const point = screen.DVIOffest?.[n];
    result[`x${n}`] = point?.x ?? entry?.[`x${n}`] ?? 0;
    result[`y${n}`] = point?.y ?? entry?.[`y${n}`] ?? 0;
  }
  return result;
}

function encodeDviExtension(info: ScreenInfo, sameDvi: boolean): Buffer {
  const previous = info[source];
  const supplied = Array.isArray(info.dviExtends)
    ? info.dviExtends
    : info.dviExtends && [info.dviExtends];
  const original = previous?.extension.length
    ? JSON.parse(previous.extension.toString('utf8', 2))
    : undefined;
  let entries: DVI1600Info[] | undefined;
  if (previous && sameDvi) {
    if (isDeepStrictEqual(supplied, original)) return previous.extension;
    entries = supplied;
  }
  if (!entries) {
    entries = [isStandardScreen, isComplexScreen].flatMap((predicate, type) => {
      const group = supplied?.filter((entry) => entry && (entry.t === 1 ? 1 : 0) === type);
      return info.screens
        .filter(predicate)
        .map((screen: ScreenRecord, i) =>
          extensionEntry(screen, i, screen[recordSource]?.extension ?? group?.[i]),
        );
    });
  }
  if (previous?.extension.length && isDeepStrictEqual(entries, original)) return previous.extension;
  const json = Buffer.from(JSON.stringify(entries));
  const size = Buffer.alloc(2);
  size.writeUInt16LE(json.length);
  return Buffer.concat([size, json]);
}

export function encodeScreenInfo(info: ScreenInfo): Buffer {
  if (!info.screens.length || info.screens.length > 255)
    throw new RangeError('Expected 1 to 255 screens');
  const previous = info[source];
  const sameDvi = previous?.dviState === dviState(info.screens);
  const header = Buffer.alloc(tableOffset + 4 * info.screens.length);
  previous?.header.copy(header);
  header.writeUInt16LE(info.version, 0);
  header.writeUInt8(info.screens.length, 132);
  const records = info.screens.map((screen, i) => {
    const bytes = encodeRecord(screen, info.version);
    header.writeUInt32LE(bytes.length, tableOffset + i * 4);
    return bytes;
  });
  const first = info.screens[0];
  if (
    (info.version === 1003 || info.version === currentVersion) &&
    isStandardScreen(first) &&
    first.DVIOffest &&
    !sameDvi
  ) {
    for (const n of [1, 2, 3, 4]) {
      const point = first.DVIOffest[n];
      if (point) {
        header.writeUInt16LE(point.x & 0xffff, 10 + (n - 1) * 4);
        header.writeUInt16LE(point.y & 0xffff, 12 + (n - 1) * 4);
      }
    }
  }
  if (previous) records.push(previous.beforeExtension);
  if (info.version === currentVersion) {
    header.writeUInt32LE(
      header.length + records.reduce((sum, item) => sum + item.length, 0),
      extensionPointer,
    );
    records.push(encodeDviExtension(info, sameDvi));
    if (previous) records.push(previous.afterExtension);
  }
  const result = Buffer.concat([header, ...records]);
  result.writeUInt16LE(crc16(result.subarray(4), 0), 2);
  return result;
}
