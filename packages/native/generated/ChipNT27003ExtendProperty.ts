import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipNT27003ExtendPropertyBase: t.Type<
  ChipNT27003ExtendPropertyBase,
  ChipNT27003ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_196, // #43
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #47
      SecondRegValue: common.UInt16,
    }),
  ],
  'ChipNT27003ExtendPropertyBase',
);
/**
 * Codec for {@link ChipNT27003ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipNT27003.decompiled.cs:42
 */
export const ChipNT27003ExtendProperty: t.Type<
  ChipNT27003ExtendProperty,
  ChipNT27003ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipNT27003ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipNT27003ExtendProperty') }),
  ],
  'ChipNT27003ExtendProperty',
);
export interface ChipNT27003ExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  FirstRegValue?: number;
  SecondRegValue?: number;
}
export interface ChipNT27003ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RegisterArray: number[];
  FirstRegValue?: number;
  SecondRegValue?: number;
}
export interface ChipNT27003ExtendProperty extends ChipNT27003ExtendPropertyBase {
  '@_xsi:type'?: 'ChipNT27003ExtendProperty';
}
export interface ChipNT27003ExtendPropertyEncoded extends ChipNT27003ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipNT27003ExtendProperty';
}
