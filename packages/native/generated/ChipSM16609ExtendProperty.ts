import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16609ExtendPropertyBase: t.Type<
  ChipSM16609ExtendPropertyBase,
  ChipSM16609ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENTH: common.Int32_42, // #3021
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #3023
      REMOVEBADPOINTSREGLENGTH: common.Int32_6, // #3025
      RemoveBadPointsRegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3029
      ChipLibVersion: common.UInt8, // #3031
      BlankingOneLevel: common.UInt8, // #3033
      BlankingTwoLevelEnable: common.Bool, // #3045
      BlankingTwoLevel: common.UInt8, // #3057
      BlankingTwoTime: common.UInt8, // #3069
      BlankingThreeLevelEnable: common.Bool, // #3081
      BlankingThreeLevel: common.UInt8, // #3093
      TheFistScanDarkCompensationLevel: common.UInt8, // #3105
      TheFistScanDarkCompensationTime: common.UInt8, // #3117
      LowGrayCompensationOne: common.UInt8, // #3129
      LowGrayCompensationTwo: common.UInt8, // #3141
      LowGrayTransverseStriationImprove: common.UInt8, // #3153
      CouplingEnhanceMode: common.Bool, // #3165
      CouplingLevel: common.UInt8, // #3177
      CouplingOptimizationOne: common.UInt8, // #3189
      CouplingOptimizationTwo: common.UInt16, // #3201
      CouplingOptimizationThreeEnable: common.Bool, // #3214
      CouplingOptimizationThree: common.UInt8, // #3226
      CouplingOptimizationFour: common.Bool, // #3238
      EliminateOpenCircuitCrossLevel: common.UInt8, // #3250
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipSM16609ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16609ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16609.decompiled.cs:3020
 */
export const ChipSM16609ExtendProperty: t.Type<
  ChipSM16609ExtendProperty,
  ChipSM16609ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16609ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16609ExtendProperty') }),
  ],
  'ChipSM16609ExtendProperty',
);
export interface ChipSM16609ExtendPropertyBase extends ChipBaseExtendPropey {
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
  BlankingThreeLevelEnable?: boolean;
  BlankingThreeLevel?: number;
  TheFistScanDarkCompensationLevel?: number;
  TheFistScanDarkCompensationTime?: number;
  LowGrayCompensationOne?: number;
  LowGrayCompensationTwo?: number;
  LowGrayTransverseStriationImprove?: number;
  CouplingEnhanceMode?: boolean;
  CouplingLevel?: number;
  CouplingOptimizationOne?: number;
  CouplingOptimizationTwo?: number;
  CouplingOptimizationThreeEnable?: boolean;
  CouplingOptimizationThree?: number;
  CouplingOptimizationFour?: boolean;
  EliminateOpenCircuitCrossLevel?: number;
  CurrentGain?: number;
}
export interface ChipSM16609ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
  BlankingThreeLevelEnable?: boolean;
  BlankingThreeLevel?: number;
  TheFistScanDarkCompensationLevel?: number;
  TheFistScanDarkCompensationTime?: number;
  LowGrayCompensationOne?: number;
  LowGrayCompensationTwo?: number;
  LowGrayTransverseStriationImprove?: number;
  CouplingEnhanceMode?: boolean;
  CouplingLevel?: number;
  CouplingOptimizationOne?: number;
  CouplingOptimizationTwo?: number;
  CouplingOptimizationThreeEnable?: boolean;
  CouplingOptimizationThree?: number;
  CouplingOptimizationFour?: boolean;
  EliminateOpenCircuitCrossLevel?: number;
  CurrentGain?: number;
}
export interface ChipSM16609ExtendProperty extends ChipSM16609ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16609ExtendProperty';
}
export interface ChipSM16609ExtendPropertyEncoded extends ChipSM16609ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16609ExtendProperty';
}
