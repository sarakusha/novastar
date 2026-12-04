import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSUM2017TExtendPropertyBase: t.Type<
  ChipSUM2017TExtendPropertyBase,
  ChipSUM2017TExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsAdvancedMode: common.Bool, // #66994
      RSetVanishingCompensation: common.UInt8, // #67007
      GSetVanishingCompensation: common.UInt8, // #67020
      BSetVanishingCompensation: common.UInt8, // #67033
      RSetVanishing: common.UInt8, // #67046
      GSetVanishing: common.UInt8, // #67059
      BSetVanishing: common.UInt8, // #67072
      RConstantSettings: common.UInt8, // #67085
      GConstantSettings: common.UInt8, // #67098
      BConstantSettings: common.UInt8, // #67111
      RedRegValueConfigFirst: common.UInt16, // #67124
      GreenRegValueConfigFirst: common.UInt16, // #67137
      BlueRegValueConfigFirst: common.UInt16, // #67150
      VRedRegValueConfigFirst: common.UInt16, // #67163
    }),
  ],
  'ChipSUM2017TExtendPropertyBase',
);
/**
 * Codec for {@link ChipSUM2017TExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:66965
 */
export const ChipSUM2017TExtendProperty: t.Type<
  ChipSUM2017TExtendProperty,
  ChipSUM2017TExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSUM2017TExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSUM2017TExtendProperty') }),
  ],
  'ChipSUM2017TExtendProperty',
);
export interface ChipSUM2017TExtendPropertyBase extends ChipBaseExtendPropey {
  IsAdvancedMode?: boolean;
  RSetVanishingCompensation?: number;
  GSetVanishingCompensation?: number;
  BSetVanishingCompensation?: number;
  RSetVanishing?: number;
  GSetVanishing?: number;
  BSetVanishing?: number;
  RConstantSettings?: number;
  GConstantSettings?: number;
  BConstantSettings?: number;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
}
export interface ChipSUM2017TExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsAdvancedMode?: boolean;
  RSetVanishingCompensation?: number;
  GSetVanishingCompensation?: number;
  BSetVanishingCompensation?: number;
  RSetVanishing?: number;
  GSetVanishing?: number;
  BSetVanishing?: number;
  RConstantSettings?: number;
  GConstantSettings?: number;
  BConstantSettings?: number;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
}
export interface ChipSUM2017TExtendProperty extends ChipSUM2017TExtendPropertyBase {
  '@_xsi:type'?: 'ChipSUM2017TExtendProperty';
}
export interface ChipSUM2017TExtendPropertyEncoded extends ChipSUM2017TExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSUM2017TExtendProperty';
}
