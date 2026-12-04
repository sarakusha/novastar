import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipCFD455CExtendPropertyBase: t.Type<
  ChipCFD455CExtendPropertyBase,
  ChipCFD455CExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      ChipLibVersion: common.UInt8, // #3785
      FirstRegValue: common.UInt16, // #3787
      SecondRegValue: common.UInt16, // #3789
      ThirdRegValue: common.UInt16, // #3791
      FourthRegValue: common.UInt16, // #3793
      FifthRegValue: common.UInt16, // #3795
      LowGrayUniformityPromote: common.UInt8, // #3797
      ColumnBlankingStrengthAdjust: common.UInt8, // #3809
      ColumnBlankingEnhanceMode: common.Bool, // #3821
      CouplingStrengthAdjust: common.UInt8, // #3833
      OpenCheckPointAdjust: common.UInt8, // #3845
      CouplingOptimization: common.Bool, // #3857
      CouplingOptimizationMode: common.UInt8, // #3869
      CouplingRangeAdjust: common.UInt8, // #3881
      PreDriverEnable: common.Bool, // #3893
      OpenProtectEnable: common.Bool, // #3905
      ScanMode: common.UInt8, // #3917
      OpenSpeed: common.UInt8, // #3929
      CurrentGear: common.UInt8, // #3941
      LowGrayCompensationStrength: common.UInt8, // #3953
      OpenDynamicCheck: common.Bool, // #3965
      WakeUpSetting: common.UInt8, // #3977
      ConstantCurrentInflectionPointSetting: common.UInt8, // #3989
      DynamicEnergyConservation: common.Bool, // #4001
      ColumnBlankingDuration: common.UInt8, // #4013
      PreDriverMode: common.UInt8, // #4025
      PreDriverDurationSetting: common.UInt8, // #4037
      OpenCheckThresholdValue: common.UInt8, // #4049
      LowGrayScatterMode: common.UInt8, // #4061
      Delay: common.UInt8, // #4073
      DataOutputSetting: common.UInt8, // #4085
    }),
  ],
  'ChipCFD455CExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD455CExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD455C.decompiled.cs:3770
 */
export const ChipCFD455CExtendProperty: t.Type<
  ChipCFD455CExtendProperty,
  ChipCFD455CExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD455CExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD455CExtendProperty') }),
  ],
  'ChipCFD455CExtendProperty',
);
export interface ChipCFD455CExtendPropertyBase extends ChipBaseExtendPropey {
  ChipLibVersion?: number;
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
  FifthRegValue?: number;
  LowGrayUniformityPromote?: number;
  ColumnBlankingStrengthAdjust?: number;
  ColumnBlankingEnhanceMode?: boolean;
  CouplingStrengthAdjust?: number;
  OpenCheckPointAdjust?: number;
  CouplingOptimization?: boolean;
  CouplingOptimizationMode?: number;
  CouplingRangeAdjust?: number;
  PreDriverEnable?: boolean;
  OpenProtectEnable?: boolean;
  ScanMode?: number;
  OpenSpeed?: number;
  CurrentGear?: number;
  LowGrayCompensationStrength?: number;
  OpenDynamicCheck?: boolean;
  WakeUpSetting?: number;
  ConstantCurrentInflectionPointSetting?: number;
  DynamicEnergyConservation?: boolean;
  ColumnBlankingDuration?: number;
  PreDriverMode?: number;
  PreDriverDurationSetting?: number;
  OpenCheckThresholdValue?: number;
  LowGrayScatterMode?: number;
  Delay?: number;
  DataOutputSetting?: number;
}
export type ChipCFD455CExtendPropertyBaseEncoded = ChipCFD455CExtendPropertyBase;
export interface ChipCFD455CExtendProperty extends ChipCFD455CExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD455CExtendProperty';
}
export type ChipCFD455CExtendPropertyEncoded = ChipCFD455CExtendProperty;
