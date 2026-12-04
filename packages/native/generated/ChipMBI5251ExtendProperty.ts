import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5251ExtendPropertyBase: t.Type<
  ChipMBI5251ExtendPropertyBase,
  ChipMBI5251ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      Reg_First: common.withDefault(common.UInt16, 1819), // #1091
      Reg_Second: common.withDefault(common.UInt16, 1536), // #1093
      Reg_Third: common.UInt16_65535, // #1095
      Reg_Fourth: common.UInt16_65535, // #1097
      Reg_Fifth: common.withDefault(common.UInt16, 28959), // #1099
      Reg_Sixth: common.withDefault(common.UInt16, 320),
    }),
    t.partial({}),
  ],
  'ChipMBI5251ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5251ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5251.decompiled.cs:1090
 */
export const ChipMBI5251ExtendProperty: t.Type<
  ChipMBI5251ExtendProperty,
  ChipMBI5251ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5251ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5251ExtendProperty') }),
  ],
  'ChipMBI5251ExtendProperty',
);
export interface ChipMBI5251ExtendPropertyBase extends ChipBaseExtendPropey {
  Reg_First: number;
  Reg_Second: number;
  Reg_Third: number;
  Reg_Fourth: number;
  Reg_Fifth: number;
  Reg_Sixth: number;
}
export interface ChipMBI5251ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  Reg_First: number;
  Reg_Second: number;
  Reg_Third: number;
  Reg_Fourth: number;
  Reg_Fifth: number;
  Reg_Sixth: number;
}
export interface ChipMBI5251ExtendProperty extends ChipMBI5251ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5251ExtendProperty';
}
export interface ChipMBI5251ExtendPropertyEncoded extends ChipMBI5251ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5251ExtendProperty';
}
