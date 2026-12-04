import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16380SHExtendPropertyBase: t.Type<
  ChipSM16380SHExtendPropertyBase,
  ChipSM16380SHExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_34, // #2724
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #2722
      ChipLibVersion: common.UInt8, // #2726
      GammaMinValue: common.UInt8, // #2728
      EliminateGhostLevel: common.UInt8, // #2740
      GammaMinen: common.Bool, // #2752
      EliminateCharactersGhostLevel: common.UInt8, // #2764
      TheFistScanDarkCompensationLevel: common.UInt8, // #2776
      LowGrayUniformity: common.UInt8, // #2788
      LowGrayCompensationOne: common.UInt8, // #2800
      LowGrayCompensationTwo: common.UInt8, // #2812
      LowGrayTransverseStriationImprove: common.UInt8, // #2824
      CouplingOptimization: common.UInt8, // #2836
      CrossBoardOptimization: common.UInt16, // #2848
      EliminateOpenCircuitCrossLevel: common.UInt8, // #2861
      CurrentGain: common.UInt8, // #2873
      EliminateGhostTimeOne: common.UInt8,
    }),
  ],
  'ChipSM16380SHExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16380SHExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16380SH.decompiled.cs:2719
 */
export const ChipSM16380SHExtendProperty: t.Type<
  ChipSM16380SHExtendProperty,
  ChipSM16380SHExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16380SHExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16380SHExtendProperty') }),
  ],
  'ChipSM16380SHExtendProperty',
);
export interface ChipSM16380SHExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RegValue: number[];
  GammaMinValue?: number;
  EliminateGhostLevel?: number;
  GammaMinen?: boolean;
  EliminateCharactersGhostLevel?: number;
  TheFistScanDarkCompensationLevel?: number;
  LowGrayUniformity?: number;
  LowGrayCompensationOne?: number;
  LowGrayCompensationTwo?: number;
  LowGrayTransverseStriationImprove?: number;
  CouplingOptimization?: number;
  CrossBoardOptimization?: number;
  EliminateOpenCircuitCrossLevel?: number;
  CurrentGain?: number;
  EliminateGhostTimeOne?: number;
}
export interface ChipSM16380SHExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RegValue: number[];
  GammaMinValue?: number;
  EliminateGhostLevel?: number;
  GammaMinen?: boolean;
  EliminateCharactersGhostLevel?: number;
  TheFistScanDarkCompensationLevel?: number;
  LowGrayUniformity?: number;
  LowGrayCompensationOne?: number;
  LowGrayCompensationTwo?: number;
  LowGrayTransverseStriationImprove?: number;
  CouplingOptimization?: number;
  CrossBoardOptimization?: number;
  EliminateOpenCircuitCrossLevel?: number;
  CurrentGain?: number;
  EliminateGhostTimeOne?: number;
}
export interface ChipSM16380SHExtendProperty extends ChipSM16380SHExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16380SHExtendProperty';
}
export interface ChipSM16380SHExtendPropertyEncoded extends ChipSM16380SHExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16380SHExtendProperty';
}
