import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipSM16169SHExtendPropertyBase: t.Type<
  ChipSM16169SHExtendPropertyBase,
  ChipSM16169SHExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_34, // #2570
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #2574
      ChipLibVersion: common.UInt8, // #2576
      EliminateGhostLevel: common.UInt8, // #2578
      GammaMinen: common.Bool, // #2590
      EliminateCharactersGhostLevel: common.UInt8, // #2602
      LowGrayUniformity: common.UInt8, // #2614
      LowGrayCompensationOne: common.UInt8, // #2626
      LowGrayTransverseStriationImprove: common.UInt8, // #2638
      CrossBoardOptimization: common.UInt8, // #2650
      GammaMinValue: common.UInt8, // #2662
      EliminateOpenCircuitCrossLevel: common.UInt8, // #2674
      CurrentGain: common.UInt8, // #2686
      EliminateGhostTimeOne: common.UInt8,
    }),
  ],
  'ChipSM16169SHExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16169SHExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16169SH.decompiled.cs:2569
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
export type ChipSM16169SHExtendPropertyBaseEncoded = ChipSM16169SHExtendPropertyBase;
export interface ChipSM16169SHExtendProperty extends ChipSM16169SHExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16169SHExtendProperty';
}
export type ChipSM16169SHExtendPropertyEncoded = ChipSM16169SHExtendProperty;
