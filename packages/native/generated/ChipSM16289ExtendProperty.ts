import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16289ExtendPropertyBase: t.Type<
  ChipSM16289ExtendPropertyBase,
  ChipSM16289ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENTH: common.Int32_35, // #3745
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #3747
      REMOVEBADPOINTSREGLENGTH: common.Int32_6, // #3749
      RemoveBadPointsRegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3753
      ChipLibVersion: common.UInt8, // #3755
      BlankingOneLevel: common.UInt8, // #3757
      BlankingTwoLevelEnable: common.Bool, // #3769
      BlankingTwoLevel: common.UInt8, // #3781
      BlankingTwoTime: common.UInt8, // #3793
      TheFistScanDarkCompensationLevel: common.UInt8, // #3805
      TheFistScanDarkCompensationTime: common.UInt8, // #3817
      LowGrayCompensationOne: common.UInt8, // #3829
      LowGrayCompensationTwo: common.UInt8, // #3841
      LowGrayTransverseStriationImprove: common.UInt8, // #3853
      CouplingLevel: common.UInt8, // #3865
      CouplingOptimizationTime: common.UInt8, // #3877
      ShortCircuitColorDeviationEn: common.Bool, // #3889
      ShortCircuitColorDeviation: common.UInt8, // #3901
      CouplingOptimizationOneEnable: common.Bool, // #3913
      CouplingOptimizationOne: common.UInt8, // #3925
      CouplingOptimizationWay: common.UInt8, // #3937
      CrossBoardOptimizationOne: common.UInt16, // #3949
      CrossBoardOptimizationTwoEnable: common.Bool, // #3962
      CrossBoardOptimizationTwo: common.UInt16, // #3974
      CrossBoardOptimizationThreeEnable: common.Bool, // #3987
      CrossBoardOptimizationThree: common.UInt8, // #3999
      EliminateOpenCircuitCrossLevel: common.UInt8, // #4011
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipSM16289ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16289ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16289.decompiled.cs:3744
 */
export const ChipSM16289ExtendProperty: t.Type<
  ChipSM16289ExtendProperty,
  ChipSM16289ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16289ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16289ExtendProperty') }),
  ],
  'ChipSM16289ExtendProperty',
);
export interface ChipSM16289ExtendPropertyBase extends ChipBaseExtendPropey {
  REGLENTH: number;
  RegValue: number[];
  REMOVEBADPOINTSREGLENGTH: number;
  RemoveBadPointsRegValue: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  BlankingOneLevel?: number;
  BlankingTwoLevelEnable?: boolean;
  BlankingTwoLevel?: number;
  BlankingTwoTime?: number;
  TheFistScanDarkCompensationLevel?: number;
  TheFistScanDarkCompensationTime?: number;
  LowGrayCompensationOne?: number;
  LowGrayCompensationTwo?: number;
  LowGrayTransverseStriationImprove?: number;
  CouplingLevel?: number;
  CouplingOptimizationTime?: number;
  ShortCircuitColorDeviationEn?: boolean;
  ShortCircuitColorDeviation?: number;
  CouplingOptimizationOneEnable?: boolean;
  CouplingOptimizationOne?: number;
  CouplingOptimizationWay?: number;
  CrossBoardOptimizationOne?: number;
  CrossBoardOptimizationTwoEnable?: boolean;
  CrossBoardOptimizationTwo?: number;
  CrossBoardOptimizationThreeEnable?: boolean;
  CrossBoardOptimizationThree?: number;
  EliminateOpenCircuitCrossLevel?: number;
  CurrentGain?: number;
}
export interface ChipSM16289ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REGLENTH: number;
  RegValue: number[];
  REMOVEBADPOINTSREGLENGTH: number;
  RemoveBadPointsRegValue: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  BlankingOneLevel?: number;
  BlankingTwoLevelEnable?: boolean;
  BlankingTwoLevel?: number;
  BlankingTwoTime?: number;
  TheFistScanDarkCompensationLevel?: number;
  TheFistScanDarkCompensationTime?: number;
  LowGrayCompensationOne?: number;
  LowGrayCompensationTwo?: number;
  LowGrayTransverseStriationImprove?: number;
  CouplingLevel?: number;
  CouplingOptimizationTime?: number;
  ShortCircuitColorDeviationEn?: boolean;
  ShortCircuitColorDeviation?: number;
  CouplingOptimizationOneEnable?: boolean;
  CouplingOptimizationOne?: number;
  CouplingOptimizationWay?: number;
  CrossBoardOptimizationOne?: number;
  CrossBoardOptimizationTwoEnable?: boolean;
  CrossBoardOptimizationTwo?: number;
  CrossBoardOptimizationThreeEnable?: boolean;
  CrossBoardOptimizationThree?: number;
  EliminateOpenCircuitCrossLevel?: number;
  CurrentGain?: number;
}
export interface ChipSM16289ExtendProperty extends ChipSM16289ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16289ExtendProperty';
}
export interface ChipSM16289ExtendPropertyEncoded extends ChipSM16289ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16289ExtendProperty';
}
