import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD335AExtendPropertyBase: t.Type<
  ChipCFD335AExtendPropertyBase,
  ChipCFD335AExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #2947
      ChipLibVersion: common.UInt8, // #2949
      FirstRegValue: common.UInt16, // #2951
      SecondRegValue: common.UInt16, // #2953
      ThirdRegValue: common.UInt16, // #2955
      FourthRegValue: common.UInt16, // #2957
      LowAshEnhanceUniformity: common.UInt8, // #2959
      OpenLowGrayOptimize: common.Bool, // #2971
      LineBlankStrength: common.UInt8, // #2983
      LineBlankEnhanceModeEn: common.Bool, // #2996
      CouplingStrengthAdjust: common.UInt8, // #3008
      OpenTestPointAdjust: common.UInt8, // #3020
      CouplingOptimizationEn: common.Bool, // #3032
      LowGrayCompsentionTimeSettingMode: common.UInt8, // #3044
      CouplingRangeAdjust: common.UInt8, // #3056
      PerDriverEnable: common.Bool, // #3068
      OpenProtectEnable: common.Bool, // #3080
      ScanMode: common.UInt8, // #3092
      CurrentGear: common.UInt8, // #3104
      LowGrayCompsentionStrength: common.UInt8, // #3116
      OpenDynamicTestEnable: common.Bool, // #3128
      CurrentCompsentionEnable: common.Bool, // #3140
      ConstantCurrentInflectionPoint: common.UInt8, // #3152
      DynamicEnergySavingEn: common.Bool, // #3180
      LineEliminationLength: common.UInt8, // #3192
      OutputResponse: common.UInt8, // #3204
      PerDriverMode: common.UInt8, // #3216
      PerDriverTimeSetting: common.UInt8, // #3228
      OpentestThresholdValue: common.UInt8, // #3240
      CurrentCompsentionGear: common.UInt8, // #3252
    }),
  ],
  'ChipCFD335AExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD335AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD335A.decompiled.cs:2946
 */
export const ChipCFD335AExtendProperty: t.Type<
  ChipCFD335AExtendProperty,
  ChipCFD335AExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD335AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD335AExtendProperty') }),
  ],
  'ChipCFD335AExtendProperty',
);
export interface ChipCFD335AExtendPropertyBase extends ChipBaseExtendPropey {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
  LowAshEnhanceUniformity?: number;
  OpenLowGrayOptimize?: boolean;
  LineBlankStrength?: number;
  LineBlankEnhanceModeEn?: boolean;
  CouplingStrengthAdjust?: number;
  OpenTestPointAdjust?: number;
  CouplingOptimizationEn?: boolean;
  LowGrayCompsentionTimeSettingMode?: number;
  CouplingRangeAdjust?: number;
  PerDriverEnable?: boolean;
  OpenProtectEnable?: boolean;
  ScanMode?: number;
  CurrentGear?: number;
  LowGrayCompsentionStrength?: number;
  OpenDynamicTestEnable?: boolean;
  CurrentCompsentionEnable?: boolean;
  ConstantCurrentInflectionPoint?: number;
  DynamicEnergySavingEn?: boolean;
  LineEliminationLength?: number;
  OutputResponse?: number;
  PerDriverMode?: number;
  PerDriverTimeSetting?: number;
  OpentestThresholdValue?: number;
  CurrentCompsentionGear?: number;
}
export interface ChipCFD335AExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
  LowAshEnhanceUniformity?: number;
  OpenLowGrayOptimize?: boolean;
  LineBlankStrength?: number;
  LineBlankEnhanceModeEn?: boolean;
  CouplingStrengthAdjust?: number;
  OpenTestPointAdjust?: number;
  CouplingOptimizationEn?: boolean;
  LowGrayCompsentionTimeSettingMode?: number;
  CouplingRangeAdjust?: number;
  PerDriverEnable?: boolean;
  OpenProtectEnable?: boolean;
  ScanMode?: number;
  CurrentGear?: number;
  LowGrayCompsentionStrength?: number;
  OpenDynamicTestEnable?: boolean;
  CurrentCompsentionEnable?: boolean;
  ConstantCurrentInflectionPoint?: number;
  DynamicEnergySavingEn?: boolean;
  LineEliminationLength?: number;
  OutputResponse?: number;
  PerDriverMode?: number;
  PerDriverTimeSetting?: number;
  OpentestThresholdValue?: number;
  CurrentCompsentionGear?: number;
}
export interface ChipCFD335AExtendProperty extends ChipCFD335AExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD335AExtendProperty';
}
export interface ChipCFD335AExtendPropertyEncoded extends ChipCFD335AExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD335AExtendProperty';
}
