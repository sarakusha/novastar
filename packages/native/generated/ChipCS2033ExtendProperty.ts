import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCS2033ExtendPropertyBase: t.Type<
  ChipCS2033ExtendPropertyBase,
  ChipCS2033ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      FirstRegValue: common.withDefault(common.UInt16, 20480), // #2997
      SecondRegValue: common.withDefault(common.UInt16, 62093), // #2999
      ThirdRegValue: common.withDefault(common.UInt16, 7265), // #3001
      FourthRegValue: common.UInt16_0,
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #2993
      ChipLibVersion: common.UInt8, // #3003
      LowAshEnhanceUniformity: common.UInt8, // #3005
      LineBlankStrength: common.UInt8, // #3017
      LineBlankEnhanceModeEn: common.Bool, // #3030
      CouplingStrengthAdjust: common.UInt8, // #3042
      OpenTestPointAdjust: common.UInt8, // #3054
      CouplingOptimizationEn: common.Bool, // #3066
      LowGrayCompsentionTimeSettingMode: common.UInt8, // #3078
      CouplingRangeAdjust: common.UInt8, // #3090
      PerDriverEnable: common.Bool, // #3102
      OpenProtectEnable: common.Bool, // #3114
      ScanMode: common.UInt8, // #3126
      OpenLowGrayOptimize: common.Bool, // #3138
      CurrentGear: common.UInt8, // #3150
      LowGrayCompsentionStrength: common.UInt8, // #3162
      OpenDynamicTestEnable: common.Bool, // #3174
      CurrentCompsentionEnable: common.Bool, // #3186
      ConstantCurrentInflectionPoint: common.UInt8, // #3198
      DynamicEnergySavingEn: common.Bool, // #3226
      LineEliminationLength: common.UInt8, // #3238
      OutputResponse: common.UInt8, // #3250
      PerDriverMode: common.UInt8, // #3262
      PerDriverTimeSetting: common.UInt8, // #3274
      OpentestThresholdValue: common.UInt8, // #3286
      CurrentCompsentionGear: common.UInt8,
    }),
  ],
  'ChipCS2033ExtendPropertyBase',
);
/**
 * Codec for {@link ChipCS2033ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCS2033.decompiled.cs:2992
 */
export const ChipCS2033ExtendProperty: t.Type<
  ChipCS2033ExtendProperty,
  ChipCS2033ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCS2033ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCS2033ExtendProperty') }),
  ],
  'ChipCS2033ExtendProperty',
);
export interface ChipCS2033ExtendPropertyBase extends ChipBaseExtendPropey {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstRegValue: number;
  SecondRegValue: number;
  ThirdRegValue: number;
  FourthRegValue: number;
  LowAshEnhanceUniformity?: number;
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
  OpenLowGrayOptimize?: boolean;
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
export interface ChipCS2033ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstRegValue: number;
  SecondRegValue: number;
  ThirdRegValue: number;
  FourthRegValue: number;
  LowAshEnhanceUniformity?: number;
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
  OpenLowGrayOptimize?: boolean;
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
export interface ChipCS2033ExtendProperty extends ChipCS2033ExtendPropertyBase {
  '@_xsi:type'?: 'ChipCS2033ExtendProperty';
}
export interface ChipCS2033ExtendPropertyEncoded extends ChipCS2033ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCS2033ExtendProperty';
}
