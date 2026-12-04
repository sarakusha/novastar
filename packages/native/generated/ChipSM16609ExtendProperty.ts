import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipSM16609ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENTH: common.Int32_42, // #3010
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #3012
      REMOVEBADPOINTSREGLENGTH: common.Int32_6, // #3014
      RemoveBadPointsRegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3018
      ChipLibVersion: common.UInt8, // #3020
      BlankingOneLevel: common.UInt8, // #3022
      BlankingTwoLevelEnable: common.Bool, // #3034
      BlankingTwoLevel: common.UInt8, // #3046
      BlankingTwoTime: common.UInt8, // #3058
      BlankingThreeLevelEnable: common.Bool, // #3070
      BlankingThreeLevel: common.UInt8, // #3082
      TheFistScanDarkCompensationLevel: common.UInt8, // #3094
      TheFistScanDarkCompensationTime: common.UInt8, // #3106
      LowGrayCompensationOne: common.UInt8, // #3118
      LowGrayCompensationTwo: common.UInt8, // #3130
      LowGrayTransverseStriationImprove: common.UInt8, // #3142
      CouplingEnhanceMode: common.Bool, // #3154
      CouplingLevel: common.UInt8, // #3166
      CouplingOptimizationOne: common.UInt8, // #3178
      CouplingOptimizationTwo: common.UInt16, // #3190
      CouplingOptimizationThreeEnable: common.Bool, // #3203
      CouplingOptimizationThree: common.UInt8, // #3215
      CouplingOptimizationFour: common.Bool, // #3227
      EliminateOpenCircuitCrossLevel: common.UInt8, // #3239
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipSM16609ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16609ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16609.decompiled.cs:3007
 */
export const ChipSM16609ExtendProperty = t.intersection(
  [
    ChipSM16609ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16609ExtendProperty') }),
  ],
  'ChipSM16609ExtendProperty',
);
export interface ChipSM16609ExtendProperty extends t.TypeOf<typeof ChipSM16609ExtendProperty> {}
