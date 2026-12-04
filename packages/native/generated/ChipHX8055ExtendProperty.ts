import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHX8055ExtendPropertyBase: t.Type<
  ChipHX8055ExtendPropertyBase,
  ChipHX8055ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegFirst: common.UInt16_8048, // #1576
      RegSecond: common.UInt16_31615, // #1578
      RegThird: common.UInt16_18183, // #1580
      RegFourth: common.UInt16_256,
    }),
    t.partial({}),
  ],
  'ChipHX8055ExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8055ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8055.decompiled.cs:1575
 */
export const ChipHX8055ExtendProperty: t.Type<
  ChipHX8055ExtendProperty,
  ChipHX8055ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHX8055ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8055ExtendProperty') }),
  ],
  'ChipHX8055ExtendProperty',
);
export interface ChipHX8055ExtendPropertyBase extends ChipBaseExtendPropey {
  RegFirst: number;
  RegSecond: number;
  RegThird: number;
  RegFourth: number;
}
export interface ChipHX8055ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegFirst: number;
  RegSecond: number;
  RegThird: number;
  RegFourth: number;
}
export interface ChipHX8055ExtendProperty extends ChipHX8055ExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8055ExtendProperty';
}
export interface ChipHX8055ExtendPropertyEncoded extends ChipHX8055ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHX8055ExtendProperty';
}
