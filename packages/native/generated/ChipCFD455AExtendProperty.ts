import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD455AExtendPropertyBase: t.Type<
  ChipCFD455AExtendPropertyBase,
  ChipCFD455AExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #3190
      ChipLibVersion: common.UInt8, // #3192
      FirstRegValue: common.UInt16, // #3194
      SecondRegValue: common.UInt16, // #3196
      ThirdRegValue: common.UInt16, // #3198
      FourthRegValue: common.UInt16, // #3200
      LowAshEnhanceUniformity: common.UInt8, // #3202
      LineBlankStrength: common.UInt8, // #3214
      LineBlankEnhanceModeEn: common.Bool, // #3227
      CouplingStrengthAdjust: common.UInt8, // #3239
      OpenTestPointAdjust: common.UInt8, // #3251
      CouplingOptimizationEn: common.Bool, // #3263
      LowGrayCompsentionTimeSettingMode: common.UInt8, // #3275
      CouplingRangeAdjust: common.UInt8, // #3287
      PerDriverEnable: common.Bool, // #3299
      OpenProtectEnable: common.Bool, // #3311
      ScanMode: common.UInt8, // #3323
      CurrentGear: common.UInt8, // #3335
      LowGrayCompsentionStrength: common.UInt8, // #3347
      OpenDynamicTestEnable: common.Bool, // #3359
      CurrentCompsentionEnable: common.Bool, // #3371
      ConstantCurrentInflectionPoint: common.UInt8, // #3383
      DynamicEnergySavingEn: common.Bool, // #3411
      LineEliminationLength: common.UInt8, // #3423
      PerDriverMode: common.UInt8, // #3435
      PerDriverTimeSetting: common.UInt8, // #3447
      OpentestThresholdValue: common.UInt8, // #3459
      LowGrayGoodLevel: common.UInt8, // #3471
      SetWeakup: common.UInt8, // #3483
    }),
  ],
  'ChipCFD455AExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD455AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD455A.decompiled.cs:3189
 */
export const ChipCFD455AExtendProperty: t.Type<
  ChipCFD455AExtendProperty,
  ChipCFD455AExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD455AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD455AExtendProperty') }),
  ],
  'ChipCFD455AExtendProperty',
);
export interface ChipCFD455AExtendPropertyBase extends ChipBaseExtendPropey {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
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
  CurrentGear?: number;
  LowGrayCompsentionStrength?: number;
  OpenDynamicTestEnable?: boolean;
  CurrentCompsentionEnable?: boolean;
  ConstantCurrentInflectionPoint?: number;
  DynamicEnergySavingEn?: boolean;
  LineEliminationLength?: number;
  PerDriverMode?: number;
  PerDriverTimeSetting?: number;
  OpentestThresholdValue?: number;
  LowGrayGoodLevel?: number;
  SetWeakup?: number;
}
export interface ChipCFD455AExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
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
  CurrentGear?: number;
  LowGrayCompsentionStrength?: number;
  OpenDynamicTestEnable?: boolean;
  CurrentCompsentionEnable?: boolean;
  ConstantCurrentInflectionPoint?: number;
  DynamicEnergySavingEn?: boolean;
  LineEliminationLength?: number;
  PerDriverMode?: number;
  PerDriverTimeSetting?: number;
  OpentestThresholdValue?: number;
  LowGrayGoodLevel?: number;
  SetWeakup?: number;
}
export interface ChipCFD455AExtendProperty extends ChipCFD455AExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD455AExtendProperty';
}
export interface ChipCFD455AExtendPropertyEncoded extends ChipCFD455AExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD455AExtendProperty';
}
