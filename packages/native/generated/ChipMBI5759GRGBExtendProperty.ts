import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5759GRGBExtendPropertyBase: t.Type<
  ChipMBI5759GRGBExtendPropertyBase,
  ChipMBI5759GRGBExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      Global1_Register1: common.withDefault(common.UInt16, 57216), // #1019
      Global1_Register2: common.UInt16_3, // #1021
      Global1_Register3: common.UInt16_11267, // #1023
      Global2_Register1: common.UInt16_11, // #1025
      Global2_Register2: common.UInt16_4096, // #1027
      Global2_Register3: common.withDefault(common.UInt16, 12315), // #1029
      Global3_Register1: common.UInt16_0, // #1031
      Global3_Register2: common.withDefault(common.UInt16, 24649), // #1033
      Global3_Register3: common.withDefault(common.UInt16, 272), // #1035
      R1_Register1: common.UInt16_16384, // #1037
      R1_Register2: common.UInt16_64929, // #1039
      R1_Register3: common.UInt16_0, // #1041
      R2_Register1: common.UInt16_1023, // #1043
      R2_Register2: common.UInt16_2080, // #1045
      R2_Register3: common.UInt16_16387, // #1047
      G1_Register1: common.UInt16_16384, // #1049
      G1_Register2: common.UInt16_64929, // #1051
      G1_Register3: common.UInt16_0, // #1053
      G2_Register1: common.UInt16_1023, // #1055
      G2_Register2: common.UInt16_2080, // #1057
      G2_Register3: common.UInt16_16387, // #1059
      B1_Register1: common.UInt16_16384, // #1061
      B1_Register2: common.UInt16_64929, // #1063
      B1_Register3: common.UInt16_0, // #1065
      B2_Register1: common.UInt16_1023, // #1067
      B2_Register2: common.UInt16_2080, // #1069
      B2_Register3: common.UInt16_16387,
    }),
    t.partial({
      RLowGrayCompsentionOne: common.UInt8, // #1073
      GLowGrayCompsentionOne: common.UInt8, // #1085
      BLowGrayCompsentionOne: common.UInt8, // #1097
      RLowGrayCompsentionTwo: common.UInt8, // #1109
      GLowGrayCompsentionTwo: common.UInt8, // #1121
      BLowGrayCompsentionTwo: common.UInt8, // #1133
      RAdvancedLowGrayCompsention: common.UInt8, // #1145
      GAdvancedLowGrayCompsention: common.UInt8, // #1157
      BAdvancedLowGrayCompsention: common.UInt8, // #1169
      RedGain: common.UInt8, // #1181
      GreenGain: common.UInt8, // #1193
      BlueGain: common.UInt8,
    }),
  ],
  'ChipMBI5759GRGBExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5759GRGBExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5759.decompiled.cs:1018
 */
export const ChipMBI5759GRGBExtendProperty: t.Type<
  ChipMBI5759GRGBExtendProperty,
  ChipMBI5759GRGBExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5759GRGBExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5759GRGBExtendProperty') }),
  ],
  'ChipMBI5759GRGBExtendProperty',
);
export interface ChipMBI5759GRGBExtendPropertyBase extends ChipBaseExtendPropey {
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
export interface ChipMBI5759GRGBExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipMBI5759GRGBExtendProperty extends ChipMBI5759GRGBExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5759GRGBExtendProperty';
}
export interface ChipMBI5759GRGBExtendPropertyEncoded extends ChipMBI5759GRGBExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5759GRGBExtendProperty';
}
