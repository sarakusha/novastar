import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipMBI5754BExtendPropertyBase = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5754B.decompiled.cs:3570
 */
export const ChipMBI5754BExtendProperty = t.intersection(
  [
    ChipMBI5754BExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5754BExtendProperty') }),
  ],
  'ChipMBI5754BExtendProperty',
);
export interface ChipMBI5754BExtendProperty extends t.TypeOf<typeof ChipMBI5754BExtendProperty> {}
