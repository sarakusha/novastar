import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSUM2117ExtendPropertyBase: t.Type<
  ChipSUM2117ExtendPropertyBase,
  ChipSUM2117ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      SetDataInput: common.Int32_1,
    }),
    t.partial({
      IsAdvancedMode: common.Bool, // #67244
      RSetVanishingCompensation: common.UInt8, // #67257
      GSetVanishingCompensation: common.UInt8, // #67270
      BSetVanishingCompensation: common.UInt8, // #67283
      RSetVanishing: common.UInt8, // #67296
      GSetVanishing: common.UInt8, // #67309
      BSetVanishing: common.UInt8, // #67322
      InflectionCurrent: common.Int32, // #67335
      SetCurrentPosition: common.Int32, // #67361
      RedRegValueConfigFirst: common.UInt16, // #67374
      GreenRegValueConfigFirst: common.UInt16, // #67387
      BlueRegValueConfigFirst: common.UInt16, // #67400
      VRedRegValueConfigFirst: common.UInt16,
    }),
  ],
  'ChipSUM2117ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSUM2117ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:67215
 */
export const ChipSUM2117ExtendProperty: t.Type<
  ChipSUM2117ExtendProperty,
  ChipSUM2117ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSUM2117ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSUM2117ExtendProperty') }),
  ],
  'ChipSUM2117ExtendProperty',
);
export interface ChipSUM2117ExtendPropertyBase extends ChipBaseExtendPropey {
  IsAdvancedMode?: boolean;
  RSetVanishingCompensation?: number;
  GSetVanishingCompensation?: number;
  BSetVanishingCompensation?: number;
  RSetVanishing?: number;
  GSetVanishing?: number;
  BSetVanishing?: number;
  InflectionCurrent?: number;
  SetCurrentPosition?: number;
  SetDataInput: number;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
}
export interface ChipSUM2117ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsAdvancedMode?: boolean;
  RSetVanishingCompensation?: number;
  GSetVanishingCompensation?: number;
  BSetVanishingCompensation?: number;
  RSetVanishing?: number;
  GSetVanishing?: number;
  BSetVanishing?: number;
  InflectionCurrent?: number;
  SetCurrentPosition?: number;
  SetDataInput: number;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
}
export interface ChipSUM2117ExtendProperty extends ChipSUM2117ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSUM2117ExtendProperty';
}
export interface ChipSUM2117ExtendPropertyEncoded extends ChipSUM2117ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSUM2117ExtendProperty';
}
