import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5253NewBExtendPropertyBase: t.Type<
  ChipMBI5253NewBExtendPropertyBase,
  ChipMBI5253NewBExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_14, // #1115
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      DarkBlockCompensationOne: common.UInt8, // #1119
      DarkBlockCompensationTwo: common.UInt8, // #1131
      DarkBlockCompensationThree: common.UInt8, // #1143
      FirstSweepElimination: common.UInt8, // #1155
      UnderEliminateGhost: common.UInt8, // #1167
      GrayHorizontalStripesEliminateEn: common.Bool, // #1179
      LowAshColorCastCompensation: common.UInt8, // #1191
      AdvancedRLowAshColorCastCompensation1: common.UInt8, // #1203
      AdvancedRLowAshColorCastCompensation2: common.UInt8, // #1215
      AdvancedRLowAshColorCastCompensation3: common.UInt8, // #1227
      GradientCompensation: common.UInt8, // #1239
      GradientCompensation1: common.UInt8, // #1251
      DislodgeBadPointsGrade: common.UInt8, // #1263
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipMBI5253NewBExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5253NewBExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5253NewB.decompiled.cs:1114
 */
export const ChipMBI5253NewBExtendProperty: t.Type<
  ChipMBI5253NewBExtendProperty,
  ChipMBI5253NewBExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5253NewBExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5253NewBExtendProperty') }),
  ],
  'ChipMBI5253NewBExtendProperty',
);
export interface ChipMBI5253NewBExtendPropertyBase extends ChipBaseExtendPropey {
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
export interface ChipMBI5253NewBExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipMBI5253NewBExtendProperty extends ChipMBI5253NewBExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5253NewBExtendProperty';
}
export interface ChipMBI5253NewBExtendPropertyEncoded extends ChipMBI5253NewBExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5253NewBExtendProperty';
}
