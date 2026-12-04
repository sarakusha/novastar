import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5762AExtendPropertyDaoBase: t.Type<
  ChipMBI5762AExtendPropertyDaoBase,
  ChipMBI5762AExtendPropertyDaoBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #3749
      RegValue100: common.XMLArray(common.UInt16, 'ushort'), // #3751
      RegValue300: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3739
      ChipLibVersion: common.UInt8, // #3753
      DarkBlockCompensationOneR: common.UInt8, // #3755
      DarkBlockCompensationOneG: common.UInt8, // #3769
      DarkBlockCompensationOneB: common.UInt8, // #3783
      DarkBlockCompensationTwoR: common.UInt8, // #3797
      DarkBlockCompensationTwoG: common.UInt8, // #3811
      DarkBlockCompensationTwoB: common.UInt8, // #3825
      DarkBlockCompensationThreeR: common.UInt8, // #3839
      DarkBlockCompensationThreeG: common.UInt8, // #3853
      DarkBlockCompensationThreeB: common.UInt8, // #3867
      AdvanceHighContrastCompensationR: common.UInt16, // #3881
      AdvanceHighContrastCompensationG: common.UInt16, // #3895
      AdvanceHighContrastCompensationB: common.UInt16, // #3909
      TheFirstScanDarkEliminateR: common.UInt8, // #3923
      TheFirstScanDarkEliminateG: common.UInt8, // #3937
      TheFirstScanDarkEliminateB: common.UInt8, // #3951
      LowGrayColorCompensationOneR: common.UInt8, // #3965
      LowGrayColorCompensationOneG: common.UInt8, // #3979
      LowGrayColorCompensationOneB: common.UInt8, // #3993
      LowGrayColorCompensationTwoR: common.UInt8, // #4007
      LowGrayColorCompensationTwoG: common.UInt8, // #4021
      LowGrayColorCompensationTwoB: common.UInt8, // #4035
      AdvanceHighContrastCompensationTwoR: common.UInt8, // #4049
      AdvanceHighContrastCompensationTwoG: common.UInt8, // #4063
      AdvanceHighContrastCompensationTwoB: common.UInt8, // #4077
      AdvanceLowGrayscaleUniformityOptimizationOneR: common.UInt8, // #4091
      AdvanceLowGrayscaleUniformityOptimizationOneG: common.UInt8, // #4105
      AdvanceLowGrayscaleUniformityOptimizationOneB: common.UInt8, // #4119
      AdvanceLowGrayscaleUniformityOptimizationTwoR: common.UInt8, // #4133
      AdvanceLowGrayscaleUniformityOptimizationTwoG: common.UInt8, // #4147
      AdvanceLowGrayscaleUniformityOptimizationTwoB: common.UInt8, // #4161
      GhostEliminateR: common.UInt8, // #4175
      GhostEliminateG: common.UInt8, // #4189
      GhostEliminateB: common.UInt8, // #4203
      HighGrayMissTimeTwoR: common.UInt8, // #4217
      HighGrayMissTimeTwoG: common.UInt8, // #4231
      HighGrayMissTimeTwoB: common.UInt8, // #4245
      OpenCircuitErrorDetectionVoltageLevelR: common.UInt8, // #4259
      OpenCircuitErrorDetectionVoltageLevelG: common.UInt8, // #4273
      OpenCircuitErrorDetectionVoltageLevelB: common.UInt8, // #4287
      CurrentGainR: common.UInt8, // #4301
      CurrentGainG: common.UInt8, // #4315
      CurrentGainB: common.UInt8,
    }),
  ],
  'ChipMBI5762AExtendPropertyDaoBase',
);
/**
 * Codec for {@link ChipMBI5762AExtendPropertyDao}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5762C.decompiled.cs:3738
 */
export const ChipMBI5762AExtendPropertyDao: t.Type<
  ChipMBI5762AExtendPropertyDao,
  ChipMBI5762AExtendPropertyDaoEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5762AExtendPropertyDaoBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5762AExtendPropertyDao') }),
  ],
  'ChipMBI5762AExtendPropertyDao',
);
export interface ChipMBI5762AExtendPropertyDaoBase extends ChipBaseExtendPropey {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RegValue: number[];
  RegValue100: number[];
  RegValue300: number[];
  DarkBlockCompensationOneR?: number;
  DarkBlockCompensationOneG?: number;
  DarkBlockCompensationOneB?: number;
  DarkBlockCompensationTwoR?: number;
  DarkBlockCompensationTwoG?: number;
  DarkBlockCompensationTwoB?: number;
  DarkBlockCompensationThreeR?: number;
  DarkBlockCompensationThreeG?: number;
  DarkBlockCompensationThreeB?: number;
  AdvanceHighContrastCompensationR?: number;
  AdvanceHighContrastCompensationG?: number;
  AdvanceHighContrastCompensationB?: number;
  TheFirstScanDarkEliminateR?: number;
  TheFirstScanDarkEliminateG?: number;
  TheFirstScanDarkEliminateB?: number;
  LowGrayColorCompensationOneR?: number;
  LowGrayColorCompensationOneG?: number;
  LowGrayColorCompensationOneB?: number;
  LowGrayColorCompensationTwoR?: number;
  LowGrayColorCompensationTwoG?: number;
  LowGrayColorCompensationTwoB?: number;
  AdvanceHighContrastCompensationTwoR?: number;
  AdvanceHighContrastCompensationTwoG?: number;
  AdvanceHighContrastCompensationTwoB?: number;
  AdvanceLowGrayscaleUniformityOptimizationOneR?: number;
  AdvanceLowGrayscaleUniformityOptimizationOneG?: number;
  AdvanceLowGrayscaleUniformityOptimizationOneB?: number;
  AdvanceLowGrayscaleUniformityOptimizationTwoR?: number;
  AdvanceLowGrayscaleUniformityOptimizationTwoG?: number;
  AdvanceLowGrayscaleUniformityOptimizationTwoB?: number;
  GhostEliminateR?: number;
  GhostEliminateG?: number;
  GhostEliminateB?: number;
  HighGrayMissTimeTwoR?: number;
  HighGrayMissTimeTwoG?: number;
  HighGrayMissTimeTwoB?: number;
  OpenCircuitErrorDetectionVoltageLevelR?: number;
  OpenCircuitErrorDetectionVoltageLevelG?: number;
  OpenCircuitErrorDetectionVoltageLevelB?: number;
  CurrentGainR?: number;
  CurrentGainG?: number;
  CurrentGainB?: number;
}
export interface ChipMBI5762AExtendPropertyDaoBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RegValue: number[];
  RegValue100: number[];
  RegValue300: number[];
  DarkBlockCompensationOneR?: number;
  DarkBlockCompensationOneG?: number;
  DarkBlockCompensationOneB?: number;
  DarkBlockCompensationTwoR?: number;
  DarkBlockCompensationTwoG?: number;
  DarkBlockCompensationTwoB?: number;
  DarkBlockCompensationThreeR?: number;
  DarkBlockCompensationThreeG?: number;
  DarkBlockCompensationThreeB?: number;
  AdvanceHighContrastCompensationR?: number;
  AdvanceHighContrastCompensationG?: number;
  AdvanceHighContrastCompensationB?: number;
  TheFirstScanDarkEliminateR?: number;
  TheFirstScanDarkEliminateG?: number;
  TheFirstScanDarkEliminateB?: number;
  LowGrayColorCompensationOneR?: number;
  LowGrayColorCompensationOneG?: number;
  LowGrayColorCompensationOneB?: number;
  LowGrayColorCompensationTwoR?: number;
  LowGrayColorCompensationTwoG?: number;
  LowGrayColorCompensationTwoB?: number;
  AdvanceHighContrastCompensationTwoR?: number;
  AdvanceHighContrastCompensationTwoG?: number;
  AdvanceHighContrastCompensationTwoB?: number;
  AdvanceLowGrayscaleUniformityOptimizationOneR?: number;
  AdvanceLowGrayscaleUniformityOptimizationOneG?: number;
  AdvanceLowGrayscaleUniformityOptimizationOneB?: number;
  AdvanceLowGrayscaleUniformityOptimizationTwoR?: number;
  AdvanceLowGrayscaleUniformityOptimizationTwoG?: number;
  AdvanceLowGrayscaleUniformityOptimizationTwoB?: number;
  GhostEliminateR?: number;
  GhostEliminateG?: number;
  GhostEliminateB?: number;
  HighGrayMissTimeTwoR?: number;
  HighGrayMissTimeTwoG?: number;
  HighGrayMissTimeTwoB?: number;
  OpenCircuitErrorDetectionVoltageLevelR?: number;
  OpenCircuitErrorDetectionVoltageLevelG?: number;
  OpenCircuitErrorDetectionVoltageLevelB?: number;
  CurrentGainR?: number;
  CurrentGainG?: number;
  CurrentGainB?: number;
}
export interface ChipMBI5762AExtendPropertyDao extends ChipMBI5762AExtendPropertyDaoBase {
  '@_xsi:type'?: 'ChipMBI5762AExtendPropertyDao';
}
export interface ChipMBI5762AExtendPropertyDaoEncoded extends ChipMBI5762AExtendPropertyDaoBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5762AExtendPropertyDao';
}
