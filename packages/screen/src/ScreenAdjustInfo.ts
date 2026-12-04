import { ScreenAdjustParams } from '@novastar/native/ScreenAdjustParams';
import { makeStruct } from '@novastar/native/common';

import { crc16 } from './common';

const headerSize = 133;
const recordSize = 40;
const originalRecord = Symbol('SCR screen adjustment');
type Adjustment = ScreenAdjustParams & { [originalRecord]?: Buffer };

export function decodeScreenAdjustInfo(data: Buffer): Required<ScreenAdjustParams>[] {
  if (!data.length) return [];
  if (data.length < headerSize) throw new RangeError('Truncated screen adjustment header');
  const count = data[132];
  const stride = data.readUInt16LE(0) <= 1001 ? 41 : recordSize;
  if (
    data.length < headerSize + count * recordSize ||
    (count && data.length < headerSize + (count - 1) * stride + 26)
  )
    throw new RangeError('Truncated screen adjustment data');
  if (data.readUInt16LE(2) !== crc16(data.subarray(4), 0))
    throw new Error('Invalid screen adjustment CRC');
  return Array.from({ length: count }, (_, i) => {
    const pos = headerSize + i * stride;
    const value = makeStruct(ScreenAdjustParams, {
      ScreenXZoomType: data[pos],
      ScreenXScale: data[pos + 1],
      ScreenYZoomType: data[pos + 2],
      ScreenYScale: data[pos + 3],
      VirtualMap: data[pos + 4],
      ScreenName: data.toString('utf16le', pos + 5, pos + 25).replace(/\0+$/, ''),
      ThreeD: data[pos + 25],
    });
    return Object.assign(value, { [originalRecord]: data.subarray(pos, pos + stride) });
  });
}

export function encodeScreenAdjustInfo(
  params: (Adjustment | undefined)[],
  previous?: Buffer,
): Buffer {
  if (previous?.length === 0 && params.every((item) => !item)) return previous;
  const version = previous?.length ? previous.readUInt16LE(0) : 1002;
  const stride = version <= 1001 ? 41 : recordSize;
  const sourceCount = previous?.[132] ?? 0;
  const sourceSize = headerSize + stride * sourceCount;
  // Legacy files use a 41-byte step for the fields, even when the last record is only 40 bytes.
  const sourceLength = previous?.length ?? 0;
  const oldShortfall = sourceCount && sourceLength ? Math.max(0, sourceSize - sourceLength) : 0;
  const data = Buffer.alloc(
    headerSize + stride * params.length - (params.length ? oldShortfall : 0),
  );
  previous?.copy(data, 0, 0, headerSize);
  data.writeUInt16LE(version, 0);
  data.writeUInt8(params.length, 132);
  params.forEach((value, i) => {
    const pos = headerSize + i * stride;
    value?.[originalRecord]?.copy(data, pos, 0, stride);
    data.writeUInt8(value?.ScreenXZoomType ?? 0, pos);
    data.writeUInt8(value?.ScreenXScale ?? 1, pos + 1);
    data.writeUInt8(value?.ScreenYZoomType ?? 0, pos + 2);
    data.writeUInt8(value?.ScreenYScale ?? 1, pos + 3);
    data.writeUInt8(value?.VirtualMap ?? 228, pos + 4);
    const name = Buffer.from(value?.ScreenName ?? '', 'utf16le');
    if (name.length > 20) throw new RangeError('SCR screen name exceeds ten UTF-16 code units');
    data.fill(0, pos + 5, pos + 25);
    name.copy(data, pos + 5);
    data.writeUInt8(value?.ThreeD ?? 0, pos + 25);
  });
  const result = Buffer.concat([data, previous?.subarray(sourceSize) ?? Buffer.alloc(0)]);
  result.writeUInt16LE(crc16(result.subarray(4), 0), 2);
  return result;
}
