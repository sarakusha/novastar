import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipSM16380SHExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_34, // #2758
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #2756
      ChipLibVersion: common.UInt8, // #2760
      GammaMinValue: common.UInt8, // #2762
      EliminateGhostLevel: common.UInt8, // #2774
      GammaMinen: common.Bool, // #2786
      EliminateCharactersGhostLevel: common.UInt8, // #2798
      TheFistScanDarkCompensationLevel: common.UInt8, // #2810
      LowGrayUniformity: common.UInt8, // #2822
      LowGrayCompensationOne: common.UInt8, // #2834
      LowGrayCompensationTwo: common.UInt8, // #2846
      LowGrayTransverseStriationImprove: common.UInt8, // #2858
      CouplingOptimization: common.UInt8, // #2870
      CrossBoardOptimization: common.UInt16, // #2882
      EliminateOpenCircuitCrossLevel: common.UInt8, // #2895
      CurrentGain: common.UInt8, // #2907
      EliminateGhostTimeOne: common.UInt8,
    }),
  ],
  'ChipSM16380SHExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16380SHExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16380SH.decompiled.cs:2751
 */
export const ChipSM16380SHExtendProperty = t.intersection(
  [
    ChipSM16380SHExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16380SHExtendProperty') }),
  ],
  'ChipSM16380SHExtendProperty',
);
export interface ChipSM16380SHExtendProperty extends t.TypeOf<typeof ChipSM16380SHExtendProperty> {}
