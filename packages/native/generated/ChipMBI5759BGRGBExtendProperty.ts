import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5759BGRGBExtendPropertyBase: t.Type<
  ChipMBI5759BGRGBExtendPropertyBase,
  ChipMBI5759BGRGBExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      Global1_Register1: common.UInt16_16384, // #49
      Global1_Register2: common.UInt16_3, // #51
      Global1_Register3: common.UInt16_11267, // #53
      Global2_Register1: common.withDefault(common.UInt16, 27), // #55
      Global2_Register2: common.UInt16_4096, // #57
      Global2_Register3: common.withDefault(common.UInt16, 32648), // #59
      Global3_Register1: common.UInt16_0, // #61
      Global3_Register2: common.withDefault(common.UInt16, 25673), // #63
      Global3_Register3: common.UInt16_16, // #65
      R1_Register1: common.UInt16_16384, // #67
      R1_Register2: common.UInt16_0, // #69
      R1_Register3: common.UInt16_0, // #71
      R2_Register1: common.UInt16_1023, // #73
      R2_Register2: common.UInt16_3072, // #75
      R2_Register3: common.UInt16_16899, // #77
      G1_Register1: common.UInt16_16384, // #79
      G1_Register2: common.UInt16_0, // #81
      G1_Register3: common.UInt16_0, // #83
      G2_Register1: common.UInt16_1023, // #85
      G2_Register2: common.UInt16_3072, // #87
      G2_Register3: common.UInt16_16899, // #89
      B1_Register1: common.UInt16_16384, // #91
      B1_Register2: common.UInt16_0, // #93
      B1_Register3: common.UInt16_0, // #95
      B2_Register1: common.UInt16_1023, // #97
      B2_Register2: common.UInt16_3072, // #99
      B2_Register3: common.UInt16_16899, // #105
      IsOpenDLLMode: common.Bool_false,
    }),
    t.partial({
      DLLMode: common.UInt8, // #127
      N: common.UInt8, // #139
      BadPiont: common.Bool, // #156
      BlankingTime: common.Int32, // #168
      LineTime: common.Int32, // #185
      GradientTime: common.Int32, // #197
      RLowGrayCompsentionOne: common.UInt8, // #209
      GLowGrayCompsentionOne: common.UInt8, // #221
      BLowGrayCompsentionOne: common.UInt8, // #233
      RLowGrayCompsentionTwo: common.UInt8, // #245
      GLowGrayCompsentionTwo: common.UInt8, // #257
      BLowGrayCompsentionTwo: common.UInt8, // #269
      RAdvancedLowGrayCompsention: common.UInt8, // #281
      GAdvancedLowGrayCompsention: common.UInt8, // #293
      BAdvancedLowGrayCompsention: common.UInt8, // #305
      RedGain: common.UInt8, // #317
      GreenGain: common.UInt8, // #329
      BlueGain: common.UInt8,
    }),
  ],
  'ChipMBI5759BGRGBExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5759BGRGBExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5759B.decompiled.cs:48
 */
export const ChipMBI5759BGRGBExtendProperty: t.Type<
  ChipMBI5759BGRGBExtendProperty,
  ChipMBI5759BGRGBExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5759BGRGBExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5759BGRGBExtendProperty') }),
  ],
  'ChipMBI5759BGRGBExtendProperty',
);
export interface ChipMBI5759BGRGBExtendPropertyBase extends ChipBaseExtendPropey {
  Global1_Register1: number;
  Global1_Register2: number;
  Global1_Register3: number;
  Global2_Register1: number;
  Global2_Register2: number;
  Global2_Register3: number;
  Global3_Register1: number;
  Global3_Register2: number;
  Global3_Register3: number;
  R1_Register1: number;
  R1_Register2: number;
  R1_Register3: number;
  R2_Register1: number;
  R2_Register2: number;
  R2_Register3: number;
  G1_Register1: number;
  G1_Register2: number;
  G1_Register3: number;
  G2_Register1: number;
  G2_Register2: number;
  G2_Register3: number;
  B1_Register1: number;
  B1_Register2: number;
  B1_Register3: number;
  B2_Register1: number;
  B2_Register2: number;
  B2_Register3: number;
  DLLMode?: number;
  IsOpenDLLMode: boolean;
  N?: number;
  BadPiont?: boolean;
  BlankingTime?: number;
  LineTime?: number;
  GradientTime?: number;
  RLowGrayCompsentionOne?: number;
  GLowGrayCompsentionOne?: number;
  BLowGrayCompsentionOne?: number;
  RLowGrayCompsentionTwo?: number;
  GLowGrayCompsentionTwo?: number;
  BLowGrayCompsentionTwo?: number;
  RAdvancedLowGrayCompsention?: number;
  GAdvancedLowGrayCompsention?: number;
  BAdvancedLowGrayCompsention?: number;
  RedGain?: number;
  GreenGain?: number;
  BlueGain?: number;
}
export interface ChipMBI5759BGRGBExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  Global1_Register1: number;
  Global1_Register2: number;
  Global1_Register3: number;
  Global2_Register1: number;
  Global2_Register2: number;
  Global2_Register3: number;
  Global3_Register1: number;
  Global3_Register2: number;
  Global3_Register3: number;
  R1_Register1: number;
  R1_Register2: number;
  R1_Register3: number;
  R2_Register1: number;
  R2_Register2: number;
  R2_Register3: number;
  G1_Register1: number;
  G1_Register2: number;
  G1_Register3: number;
  G2_Register1: number;
  G2_Register2: number;
  G2_Register3: number;
  B1_Register1: number;
  B1_Register2: number;
  B1_Register3: number;
  B2_Register1: number;
  B2_Register2: number;
  B2_Register3: number;
  DLLMode?: number;
  IsOpenDLLMode: boolean;
  N?: number;
  BadPiont?: boolean;
  BlankingTime?: number;
  LineTime?: number;
  GradientTime?: number;
  RLowGrayCompsentionOne?: number;
  GLowGrayCompsentionOne?: number;
  BLowGrayCompsentionOne?: number;
  RLowGrayCompsentionTwo?: number;
  GLowGrayCompsentionTwo?: number;
  BLowGrayCompsentionTwo?: number;
  RAdvancedLowGrayCompsention?: number;
  GAdvancedLowGrayCompsention?: number;
  BAdvancedLowGrayCompsention?: number;
  RedGain?: number;
  GreenGain?: number;
  BlueGain?: number;
}
export interface ChipMBI5759BGRGBExtendProperty extends ChipMBI5759BGRGBExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5759BGRGBExtendProperty';
}
export interface ChipMBI5759BGRGBExtendPropertyEncoded extends ChipMBI5759BGRGBExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5759BGRGBExtendProperty';
}
