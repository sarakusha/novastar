import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipSM16289ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENTH: common.Int32_35, // #3689
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #3691
      REMOVEBADPOINTSREGLENGTH: common.Int32_6, // #3693
      RemoveBadPointsRegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3697
      ChipLibVersion: common.UInt8, // #3699
      BlankingOneLevel: common.UInt8, // #3701
      BlankingTwoLevelEnable: common.Bool, // #3713
      BlankingTwoLevel: common.UInt8, // #3725
      BlankingTwoTime: common.UInt8, // #3737
      TheFistScanDarkCompensationLevel: common.UInt8, // #3749
      TheFistScanDarkCompensationTime: common.UInt8, // #3761
      LowGrayCompensationOne: common.UInt8, // #3773
      LowGrayCompensationTwo: common.UInt8, // #3785
      LowGrayTransverseStriationImprove: common.UInt8, // #3797
      CouplingLevel: common.UInt8, // #3809
      CouplingOptimizationTime: common.UInt8, // #3821
      ShortCircuitColorDeviationEn: common.Bool, // #3833
      ShortCircuitColorDeviation: common.UInt8, // #3845
      CouplingOptimizationOneEnable: common.Bool, // #3857
      CouplingOptimizationOne: common.UInt8, // #3869
      CouplingOptimizationWay: common.UInt8, // #3881
      CrossBoardOptimizationOne: common.UInt16, // #3893
      CrossBoardOptimizationTwoEnable: common.Bool, // #3906
      CrossBoardOptimizationTwo: common.UInt16, // #3918
      CrossBoardOptimizationThreeEnable: common.Bool, // #3931
      CrossBoardOptimizationThree: common.UInt8, // #3943
      EliminateOpenCircuitCrossLevel: common.UInt8, // #3955
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipSM16289ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16289ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16289.decompiled.cs:3686
 */
export const ChipSM16289ExtendProperty = t.intersection(
  [
    ChipSM16289ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16289ExtendProperty') }),
  ],
  'ChipSM16289ExtendProperty',
);
export interface ChipSM16289ExtendProperty extends t.TypeOf<typeof ChipSM16289ExtendProperty> {}
