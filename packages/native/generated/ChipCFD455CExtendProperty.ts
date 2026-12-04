import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD455CExtendPropertyBase: t.Type<
  ChipCFD455CExtendPropertyBase,
  ChipCFD455CExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      ChipLibVersion: common.UInt8, // #3829
      FirstRegValue: common.UInt16, // #3831
      SecondRegValue: common.UInt16, // #3833
      ThirdRegValue: common.UInt16, // #3835
      FourthRegValue: common.UInt16, // #3837
      FifthRegValue: common.UInt16, // #3839
      LowGrayUniformityPromote: common.UInt8, // #3841
      OpenLowGrayOptimize: common.Bool, // #3853
      ColumnBlankingStrengthAdjust: common.UInt8, // #3865
      ColumnBlankingEnhanceMode: common.Bool, // #3877
      CouplingStrengthAdjust: common.UInt8, // #3889
      OpenCheckPointAdjust: common.UInt8, // #3901
      CouplingOptimization: common.Bool, // #3913
      CouplingOptimizationMode: common.UInt8, // #3925
      CouplingRangeAdjust: common.UInt8, // #3937
      PreDriverEnable: common.Bool, // #3949
      OpenProtectEnable: common.Bool, // #3961
      ScanMode: common.UInt8, // #3973
      OpenSpeed: common.UInt8, // #3985
      CurrentGear: common.UInt8, // #3997
      LowGrayCompensationStrength: common.UInt8, // #4009
      OpenDynamicCheck: common.Bool, // #4021
      WakeUpSetting: common.UInt8, // #4033
      ConstantCurrentInflectionPointSetting: common.UInt8, // #4045
      DynamicEnergyConservation: common.Bool, // #4057
      ColumnBlankingDuration: common.UInt8, // #4069
      PreDriverMode: common.UInt8, // #4081
      PreDriverDurationSetting: common.UInt8, // #4093
      OpenCheckThresholdValue: common.UInt8, // #4105
      LowGrayScatterMode: common.UInt8, // #4117
      Delay: common.UInt8, // #4129
      DataOutputSetting: common.UInt8, // #4141
    }),
  ],
  'ChipCFD455CExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD455CExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD455C.decompiled.cs:3816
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
  OpenLowGrayOptimize?: boolean;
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
export interface ChipCFD455CExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  ChipLibVersion?: number;
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
  FifthRegValue?: number;
  LowGrayUniformityPromote?: number;
  OpenLowGrayOptimize?: boolean;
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
export interface ChipCFD455CExtendProperty extends ChipCFD455CExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD455CExtendProperty';
}
export interface ChipCFD455CExtendPropertyEncoded extends ChipCFD455CExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD455CExtendProperty';
}
