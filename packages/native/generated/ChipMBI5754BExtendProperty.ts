import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipMBI5754BExtendPropertyBase: t.Type<
  ChipMBI5754BExtendPropertyBase,
  ChipMBI5754BExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_16, // #3573
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      ScanType: common.Int32, // #3577
      GclkMode: common.Bool, // #3590
      GclkNumberAdd: common.Int32, // #3607
      M: common.UInt8, // #3619
      G: common.UInt8, // #3640
      LineBlankingTime: common.Int32, // #3653
      GradualTransitionOptimizationTime: common.Int32, // #3665
      RefrashDouble: common.UInt8, // #3677
      GclkDouble: common.Bool, // #3689
      GrayDepth: common.UInt8, // #3701
      TableLab: common.UInt8, // #3717
      GrayEhanced: common.Bool, // #3729
      DarkBlockCompensationOne: common.UInt8, // #3741
      DarkBlockCompensationTwo: common.UInt8, // #3753
      DarkBlockCompensationThree: common.UInt8, // #3765
      FirstSweepElimination: common.UInt8, // #3777
      UnderEliminateGhost: common.UInt8, // #3789
      GrayHorizontalStripesEliminateEn: common.Bool, // #3801
      LowAshColorCastCompensation: common.UInt8, // #3813
      LowAshColorCastCompensationDll: common.UInt8, // #3825
      AdvancedRLowAshColorCastCompensation1: common.UInt8, // #3837
      AdvancedRLowAshColorCastCompensation2: common.UInt8, // #3849
      AdvancedRLowAshColorCastCompensation3: common.UInt8, // #3861
      GradientCompensation: common.UInt8, // #3873
      GradientCompensation1: common.UInt8, // #3885
      FailureLEDElimination: common.Bool, // #3897
      DislodgeBadPointsGrade: common.UInt8, // #3909
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipMBI5754BExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5754BExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5754B.decompiled.cs:3572
 */
export const ChipMBI5754BExtendProperty: t.Type<
  ChipMBI5754BExtendProperty,
  ChipMBI5754BExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5754BExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5754BExtendProperty') }),
  ],
  'ChipMBI5754BExtendProperty',
);
export interface ChipMBI5754BExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  ScanType?: number;
  GclkMode?: boolean;
  GclkNumberAdd?: number;
  M?: number;
  G?: number;
  LineBlankingTime?: number;
  GradualTransitionOptimizationTime?: number;
  RefrashDouble?: number;
  GclkDouble?: boolean;
  GrayDepth?: number;
  TableLab?: number;
  GrayEhanced?: boolean;
  DarkBlockCompensationOne?: number;
  DarkBlockCompensationTwo?: number;
  DarkBlockCompensationThree?: number;
  FirstSweepElimination?: number;
  UnderEliminateGhost?: number;
  GrayHorizontalStripesEliminateEn?: boolean;
  LowAshColorCastCompensation?: number;
  LowAshColorCastCompensationDll?: number;
  AdvancedRLowAshColorCastCompensation1?: number;
  AdvancedRLowAshColorCastCompensation2?: number;
  AdvancedRLowAshColorCastCompensation3?: number;
  GradientCompensation?: number;
  GradientCompensation1?: number;
  FailureLEDElimination?: boolean;
  DislodgeBadPointsGrade?: number;
  CurrentGain?: number;
}
export type ChipMBI5754BExtendPropertyBaseEncoded = ChipMBI5754BExtendPropertyBase;
export interface ChipMBI5754BExtendProperty extends ChipMBI5754BExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5754BExtendProperty';
}
export type ChipMBI5754BExtendPropertyEncoded = ChipMBI5754BExtendProperty;
