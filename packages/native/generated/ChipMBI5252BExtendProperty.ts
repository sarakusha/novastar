import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5252BExtendPropertyBase: t.Type<
  ChipMBI5252BExtendPropertyBase,
  ChipMBI5252BExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_14, // #1139
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      DarkBlockCompensationOne: common.UInt8, // #1143
      DarkBlockCompensationTwo: common.UInt8, // #1155
      DarkBlockCompensationThree: common.UInt8, // #1167
      FirstSweepElimination: common.UInt8, // #1179
      UnderEliminateGhost: common.UInt8, // #1191
      GrayHorizontalStripesEliminateEn: common.Bool, // #1203
      LowAshColorCastCompensation: common.UInt8, // #1215
      AdvancedRLowAshColorCastCompensation1: common.UInt8, // #1227
      AdvancedRLowAshColorCastCompensation2: common.UInt8, // #1239
      AdvancedRLowAshColorCastCompensation3: common.UInt8, // #1251
      GradientCompensation: common.UInt8, // #1263
      GradientCompensation1: common.UInt8, // #1275
      DislodgeBadPointsGrade: common.UInt8, // #1287
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipMBI5252BExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5252BExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5252B.decompiled.cs:1138
 */
export const ChipMBI5252BExtendProperty: t.Type<
  ChipMBI5252BExtendProperty,
  ChipMBI5252BExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5252BExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5252BExtendProperty') }),
  ],
  'ChipMBI5252BExtendProperty',
);
export interface ChipMBI5252BExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  DarkBlockCompensationOne?: number;
  DarkBlockCompensationTwo?: number;
  DarkBlockCompensationThree?: number;
  FirstSweepElimination?: number;
  UnderEliminateGhost?: number;
  GrayHorizontalStripesEliminateEn?: boolean;
  LowAshColorCastCompensation?: number;
  AdvancedRLowAshColorCastCompensation1?: number;
  AdvancedRLowAshColorCastCompensation2?: number;
  AdvancedRLowAshColorCastCompensation3?: number;
  GradientCompensation?: number;
  GradientCompensation1?: number;
  DislodgeBadPointsGrade?: number;
  CurrentGain?: number;
}
export interface ChipMBI5252BExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RegisterArray: number[];
  DarkBlockCompensationOne?: number;
  DarkBlockCompensationTwo?: number;
  DarkBlockCompensationThree?: number;
  FirstSweepElimination?: number;
  UnderEliminateGhost?: number;
  GrayHorizontalStripesEliminateEn?: boolean;
  LowAshColorCastCompensation?: number;
  AdvancedRLowAshColorCastCompensation1?: number;
  AdvancedRLowAshColorCastCompensation2?: number;
  AdvancedRLowAshColorCastCompensation3?: number;
  GradientCompensation?: number;
  GradientCompensation1?: number;
  DislodgeBadPointsGrade?: number;
  CurrentGain?: number;
}
export interface ChipMBI5252BExtendProperty extends ChipMBI5252BExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5252BExtendProperty';
}
export interface ChipMBI5252BExtendPropertyEncoded extends ChipMBI5252BExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5252BExtendProperty';
}
