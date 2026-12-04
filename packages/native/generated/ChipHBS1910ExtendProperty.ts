import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHBS1910ExtendPropertyBase: t.Type<
  ChipHBS1910ExtendPropertyBase,
  ChipHBS1910ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RegFirst: common.UInt16, // #1112
      RegSecond: common.UInt16, // #1114
      IsUseNewModule: common.Bool, // #1116
      ChipLibVersion: common.UInt8, // #1118
      Gain: common.UInt16, // #1120
    }),
  ],
  'ChipHBS1910ExtendPropertyBase',
);
/**
 * Codec for {@link ChipHBS1910ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHBS1910.decompiled.cs:1111
 */
export const ChipHBS1910ExtendProperty: t.Type<
  ChipHBS1910ExtendProperty,
  ChipHBS1910ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHBS1910ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHBS1910ExtendProperty') }),
  ],
  'ChipHBS1910ExtendProperty',
);
export interface ChipHBS1910ExtendPropertyBase extends ChipBaseExtendPropey {
  RegFirst?: number;
  RegSecond?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  Gain?: number;
}
export interface ChipHBS1910ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegFirst?: number;
  RegSecond?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  Gain?: number;
}
export interface ChipHBS1910ExtendProperty extends ChipHBS1910ExtendPropertyBase {
  '@_xsi:type'?: 'ChipHBS1910ExtendProperty';
}
export interface ChipHBS1910ExtendPropertyEncoded extends ChipHBS1910ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHBS1910ExtendProperty';
}
