import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipMBI5762AExtendPropertyDaoBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #3654
      RegValue100: common.XMLArray(common.UInt16, 'ushort'), // #3656
      RegValue300: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3644
      ChipLibVersion: common.UInt8, // #3658
      DarkBlockCompensationOneR: common.UInt8, // #3660
      DarkBlockCompensationOneG: common.UInt8, // #3674
      DarkBlockCompensationOneB: common.UInt8, // #3688
      DarkBlockCompensationTwoR: common.UInt8, // #3702
      DarkBlockCompensationTwoG: common.UInt8, // #3716
      DarkBlockCompensationTwoB: common.UInt8, // #3730
      DarkBlockCompensationThreeR: common.UInt8, // #3744
      DarkBlockCompensationThreeG: common.UInt8, // #3758
      DarkBlockCompensationThreeB: common.UInt8, // #3772
      AdvanceHighContrastCompensationR: common.UInt16, // #3786
      AdvanceHighContrastCompensationG: common.UInt16, // #3800
      AdvanceHighContrastCompensationB: common.UInt16, // #3814
      TheFirstScanDarkEliminateR: common.UInt8, // #3828
      TheFirstScanDarkEliminateG: common.UInt8, // #3842
      TheFirstScanDarkEliminateB: common.UInt8, // #3856
      LowGrayColorCompensationOneR: common.UInt8, // #3870
      LowGrayColorCompensationOneG: common.UInt8, // #3884
      LowGrayColorCompensationOneB: common.UInt8, // #3898
      LowGrayColorCompensationTwoR: common.UInt8, // #3912
      LowGrayColorCompensationTwoG: common.UInt8, // #3926
      LowGrayColorCompensationTwoB: common.UInt8, // #3940
      AdvanceHighContrastCompensationTwoR: common.UInt8, // #3954
      AdvanceHighContrastCompensationTwoG: common.UInt8, // #3968
      AdvanceHighContrastCompensationTwoB: common.UInt8, // #3982
      AdvanceLowGrayscaleUniformityOptimizationOneR: common.UInt8, // #3996
      AdvanceLowGrayscaleUniformityOptimizationOneG: common.UInt8, // #4010
      AdvanceLowGrayscaleUniformityOptimizationOneB: common.UInt8, // #4024
      AdvanceLowGrayscaleUniformityOptimizationTwoR: common.UInt8, // #4038
      AdvanceLowGrayscaleUniformityOptimizationTwoG: common.UInt8, // #4052
      AdvanceLowGrayscaleUniformityOptimizationTwoB: common.UInt8, // #4066
      GhostEliminateR: common.UInt8, // #4080
      GhostEliminateG: common.UInt8, // #4094
      GhostEliminateB: common.UInt8, // #4108
      HighGrayMissTimeTwoR: common.UInt8, // #4122
      HighGrayMissTimeTwoG: common.UInt8, // #4136
      HighGrayMissTimeTwoB: common.UInt8, // #4150
      OpenCircuitErrorDetectionVoltageLevelR: common.UInt8, // #4164
      OpenCircuitErrorDetectionVoltageLevelG: common.UInt8, // #4178
      OpenCircuitErrorDetectionVoltageLevelB: common.UInt8, // #4192
      CurrentGainR: common.UInt8, // #4206
      CurrentGainG: common.UInt8, // #4220
      CurrentGainB: common.UInt8,
    }),
  ],
  'ChipMBI5762AExtendPropertyDaoBase',
);
/**
 * Codec for {@link ChipMBI5762AExtendPropertyDao}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5762C.decompiled.cs:3641
 */
export const ChipMBI5762AExtendPropertyDao = t.intersection(
  [
    ChipMBI5762AExtendPropertyDaoBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5762AExtendPropertyDao') }),
  ],
  'ChipMBI5762AExtendPropertyDao',
);
export interface ChipMBI5762AExtendPropertyDao extends t.TypeOf<
  typeof ChipMBI5762AExtendPropertyDao
> {}
