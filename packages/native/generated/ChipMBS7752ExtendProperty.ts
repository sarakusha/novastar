import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBS7752ExtendPropertyBase: t.Type<
  ChipMBS7752ExtendPropertyBase,
  ChipMBS7752ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_18, // #48
      REMOVEBADPOINTSLENGTH: common.Int32_7, // #50
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'), // #54
      RemoveBadPointsRegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #56
      DarkBlockCompensationEn: common.Bool, // #58
      DarkBlockCompensationOne: common.UInt8, // #70
      DarkBlockCompensationTwo: common.UInt8, // #82
      DarkBlockCompensationThree: common.UInt8, // #94
      FirstSweepDimElimination: common.UInt8, // #106
      FirstSweepDimEliminationEn: common.Bool, // #118
      AdvancedLowAshColorCastCompensation1: common.UInt8, // #130
      AdvancedLowAshColorCastCompensation1En: common.Bool, // #142
      AdvancedLowAshColorCastCompensation2: common.UInt8, // #154
      AdvancedLowAshColorCastCompensation2En: common.Bool, // #166
      LowGrayAdjustGrade: common.UInt8, // #178
      LowGrayLevelOptimization: common.UInt8, // #190
      OpenTestGrade: common.UInt8, // #215
      Gain: common.Int32,
    }),
  ],
  'ChipMBS7752ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBS7752ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBS7752.decompiled.cs:47
 */
export const ChipMBS7752ExtendProperty: t.Type<
  ChipMBS7752ExtendProperty,
  ChipMBS7752ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBS7752ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBS7752ExtendProperty') }),
  ],
  'ChipMBS7752ExtendProperty',
);
export interface ChipMBS7752ExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  REMOVEBADPOINTSLENGTH: number;
  RegisterArray: number[];
  FirstRegValue?: number;
  RemoveBadPointsRegValue: number[];
  DarkBlockCompensationEn?: boolean;
  DarkBlockCompensationOne?: number;
  DarkBlockCompensationTwo?: number;
  DarkBlockCompensationThree?: number;
  FirstSweepDimElimination?: number;
  FirstSweepDimEliminationEn?: boolean;
  AdvancedLowAshColorCastCompensation1?: number;
  AdvancedLowAshColorCastCompensation1En?: boolean;
  AdvancedLowAshColorCastCompensation2?: number;
  AdvancedLowAshColorCastCompensation2En?: boolean;
  LowGrayAdjustGrade?: number;
  LowGrayLevelOptimization?: number;
  OpenTestGrade?: number;
  Gain?: number;
}
export interface ChipMBS7752ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  REMOVEBADPOINTSLENGTH: number;
  RegisterArray: number[];
  FirstRegValue?: number;
  RemoveBadPointsRegValue: number[];
  DarkBlockCompensationEn?: boolean;
  DarkBlockCompensationOne?: number;
  DarkBlockCompensationTwo?: number;
  DarkBlockCompensationThree?: number;
  FirstSweepDimElimination?: number;
  FirstSweepDimEliminationEn?: boolean;
  AdvancedLowAshColorCastCompensation1?: number;
  AdvancedLowAshColorCastCompensation1En?: boolean;
  AdvancedLowAshColorCastCompensation2?: number;
  AdvancedLowAshColorCastCompensation2En?: boolean;
  LowGrayAdjustGrade?: number;
  LowGrayLevelOptimization?: number;
  OpenTestGrade?: number;
  Gain?: number;
}
export interface ChipMBS7752ExtendProperty extends ChipMBS7752ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBS7752ExtendProperty';
}
export interface ChipMBS7752ExtendPropertyEncoded extends ChipMBS7752ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBS7752ExtendProperty';
}
