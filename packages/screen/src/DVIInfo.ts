import { GraphicsDVIPortInfo } from '@novastar/native/GraphicsDVIPortInfo';
import { isLeft } from 'fp-ts/lib/Either.js';
import { PathReporter } from 'io-ts/lib/PathReporter.js';
import { ExtractType, Struct } from 'typed-struct';

import { crc16 } from './common';

export const DVIInfo = new Struct('DVIInfo')
  .UInt16LE('version')
  .UInt16LE('crc')
  .UInt8('DviPortCols')
  .UInt8('DviPortRows')
  .UInt16LE('GraphicsWidth')
  .UInt16LE('GraphicsHeight')
  .compile();

export type DVIInfo = ExtractType<typeof DVIInfo, false>;

export const decodeGraphicsDVIPortInfo = (data: Buffer): [GraphicsDVIPortInfo, number] => {
  if (data.length < DVIInfo.baseSize) throw new RangeError('Truncated DVI information');
  const info = new DVIInfo(data);
  if (info.crc !== crc16(data.slice(4), 0)) throw new TypeError('Invalid dvi info crc');
  const validation = GraphicsDVIPortInfo.decode(info.toJSON());
  if (isLeft(validation))
    throw new TypeError(`Invalid dvi info: ${PathReporter.report(validation)}`);
  return [validation.right, info.version];
};
