import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5754BExtendPropertyBase: t.Type<
  ChipMBI5754BExtendPropertyBase,
  ChipMBI5754BExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_16, // #3590
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      ScanType: common.Int32, // #3594
      GclkMode: common.Bool, // #3607
      GclkNumberAdd: common.Int32, // #3624
      M: common.UInt8, // #3636
      G: common.UInt8, // #3657
      LineBlankingTime: common.Int32, // #3670
      GradualTransitionOptimizationTime: common.Int32, // #3682
      RefrashDouble: common.UInt8, // #3694
      GclkDouble: common.Bool, // #3706
      GrayDepth: common.UInt8, // #3718
      TableLab: common.UInt8, // #3734
      GrayEhanced: common.Bool, // #3746
      DarkBlockCompensationOne: common.UInt8, // #3758
      DarkBlockCompensationTwo: common.UInt8, // #3770
      DarkBlockCompensationThree: common.UInt8, // #3782
      FirstSweepElimination: common.UInt8, // #3794
      UnderEliminateGhost: common.UInt8, // #3806
      GrayHorizontalStripesEliminateEn: common.Bool, // #3818
      LowAshColorCastCompensation: common.UInt8, // #3830
      LowAshColorCastCompensationDll: common.UInt8, // #3842
      AdvancedRLowAshColorCastCompensation1: common.UInt8, // #3854
      AdvancedRLowAshColorCastCompensation2: common.UInt8, // #3866
      AdvancedRLowAshColorCastCompensation3: common.UInt8, // #3878
      GradientCompensation: common.UInt8, // #3890
      GradientCompensation1: common.UInt8, // #3902
      FailureLEDElimination: common.Bool, // #3914
      DislodgeBadPointsGrade: common.UInt8, // #3926
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipMBI5754BExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5754BExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5754B.decompiled.cs:3589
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
export interface ChipMBI5754BExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipMBI5754BExtendProperty extends ChipMBI5754BExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5754BExtendProperty';
}
export interface ChipMBI5754BExtendPropertyEncoded extends ChipMBI5754BExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5754BExtendProperty';
}
