import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipSUM2017TExtendPropertyBase: t.Type<
  ChipSUM2017TExtendPropertyBase,
  ChipSUM2017TExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsAdvancedMode: common.Bool, // #64603
      RSetVanishingCompensation: common.UInt8, // #64616
      GSetVanishingCompensation: common.UInt8, // #64629
      BSetVanishingCompensation: common.UInt8, // #64642
      RSetVanishing: common.UInt8, // #64655
      GSetVanishing: common.UInt8, // #64668
      BSetVanishing: common.UInt8, // #64681
      RConstantSettings: common.UInt8, // #64694
      GConstantSettings: common.UInt8, // #64707
      BConstantSettings: common.UInt8, // #64720
      RedRegValueConfigFirst: common.UInt16, // #64733
      GreenRegValueConfigFirst: common.UInt16, // #64746
      BlueRegValueConfigFirst: common.UInt16, // #64759
      VRedRegValueConfigFirst: common.UInt16, // #64772
    }),
  ],
  'ChipSUM2017TExtendPropertyBase',
);
/**
 * Codec for {@link ChipSUM2017TExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:64574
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
export type ChipSUM2017TExtendPropertyBaseEncoded = ChipSUM2017TExtendPropertyBase;
export interface ChipSUM2017TExtendProperty extends ChipSUM2017TExtendPropertyBase {
  '@_xsi:type'?: 'ChipSUM2017TExtendProperty';
}
export type ChipSUM2017TExtendPropertyEncoded = ChipSUM2017TExtendProperty;
