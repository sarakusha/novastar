import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16169SHExtendPropertyBase: t.Type<
  ChipSM16169SHExtendPropertyBase,
  ChipSM16169SHExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_34, // #2579
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #2583
      ChipLibVersion: common.UInt8, // #2585
      EliminateGhostLevel: common.UInt8, // #2587
      GammaMinen: common.Bool, // #2599
      EliminateCharactersGhostLevel: common.UInt8, // #2611
      LowGrayUniformity: common.UInt8, // #2623
      LowGrayCompensationOne: common.UInt8, // #2635
      LowGrayTransverseStriationImprove: common.UInt8, // #2647
      CrossBoardOptimization: common.UInt8, // #2659
      GammaMinValue: common.UInt8, // #2671
      EliminateOpenCircuitCrossLevel: common.UInt8, // #2683
      CurrentGain: common.UInt8, // #2695
      EliminateGhostTimeOne: common.UInt8,
    }),
  ],
  'ChipSM16169SHExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16169SHExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16169SH.decompiled.cs:2578
 */
export const ChipSM16169SHExtendProperty: t.Type<
  ChipSM16169SHExtendProperty,
  ChipSM16169SHExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16169SHExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16169SHExtendProperty') }),
  ],
  'ChipSM16169SHExtendProperty',
);
export interface ChipSM16169SHExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegValue: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  EliminateGhostLevel?: number;
  GammaMinen?: boolean;
  EliminateCharactersGhostLevel?: number;
  LowGrayUniformity?: number;
  LowGrayCompensationOne?: number;
  LowGrayTransverseStriationImprove?: number;
  CrossBoardOptimization?: number;
  GammaMinValue?: number;
  EliminateOpenCircuitCrossLevel?: number;
  CurrentGain?: number;
  EliminateGhostTimeOne?: number;
}
export interface ChipSM16169SHExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RegValue: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  EliminateGhostLevel?: number;
  GammaMinen?: boolean;
  EliminateCharactersGhostLevel?: number;
  LowGrayUniformity?: number;
  LowGrayCompensationOne?: number;
  LowGrayTransverseStriationImprove?: number;
  CrossBoardOptimization?: number;
  GammaMinValue?: number;
  EliminateOpenCircuitCrossLevel?: number;
  CurrentGain?: number;
  EliminateGhostTimeOne?: number;
}
export interface ChipSM16169SHExtendProperty extends ChipSM16169SHExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16169SHExtendProperty';
}
export interface ChipSM16169SHExtendPropertyEncoded extends ChipSM16169SHExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16169SHExtendProperty';
}
