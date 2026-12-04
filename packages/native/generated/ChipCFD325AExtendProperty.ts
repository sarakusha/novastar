import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD325AExtendPropertyBase: t.Type<
  ChipCFD325AExtendPropertyBase,
  ChipCFD325AExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #2097
      ChipLibVersion: common.UInt8, // #2099
      FirstRegValue: common.UInt16, // #2101
      SecondRegValue: common.UInt16, // #2103
      ThirdRegValue: common.UInt16, // #2105
      FourthRegValue: common.UInt16, // #2107
      LowAshEnhanceUniformity: common.UInt8, // #2109
      LineBlankStrength: common.UInt8, // #2121
      LineBlankEnhanceModeEn: common.Bool, // #2134
      CouplingStrengthAdjust: common.UInt8, // #2146
      OpenTestPointAdjust: common.UInt8, // #2158
      CouplingOptimizationEn: common.Bool, // #2170
      CouplingRangeAdjust: common.UInt8, // #2186
      PerDriverEnable: common.Bool, // #2198
      OpenProtectEnable: common.Bool, // #2214
      ScanMode: common.UInt8, // #2230
      OpenLowGrayOptimize: common.Bool, // #2242
      CurrentGear: common.UInt8, // #2254
      LowGrayCompsentionStrength: common.UInt8, // #2266
      OpenDynamicTestEnable: common.Bool, // #2278
      CurrentCompsentionEnable: common.Bool, // #2294
      ConstantCurrentInflectionPoint: common.UInt8, // #2310
      GclkDoubleLine: common.Bool, // #2338
      DynamicEnergySavingEn: common.Bool, // #2354
      LineEliminationLength: common.UInt8, // #2370
      OpenSpeed: common.UInt8, // #2382
      PerDriverMode: common.UInt8, // #2394
      PerDriverTimeSetting: common.UInt8, // #2406
      OpentestThresholdValue: common.UInt8, // #2418
      LowGrayGoodLevel: common.UInt8, // #2430
      SetWeakup: common.UInt8, // #2442
    }),
  ],
  'ChipCFD325AExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD325AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD325A.decompiled.cs:2096
 */
export const ChipCFD325AExtendProperty: t.Type<
  ChipCFD325AExtendProperty,
  ChipCFD325AExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD325AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD325AExtendProperty') }),
  ],
  'ChipCFD325AExtendProperty',
);
export interface ChipCFD325AExtendPropertyBase extends ChipBaseExtendPropey {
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
  GclkDoubleLine?: boolean;
  DynamicEnergySavingEn?: boolean;
  LineEliminationLength?: number;
  OpenSpeed?: number;
  PerDriverMode?: number;
  PerDriverTimeSetting?: number;
  OpentestThresholdValue?: number;
  LowGrayGoodLevel?: number;
  SetWeakup?: number;
}
export interface ChipCFD325AExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
  GclkDoubleLine?: boolean;
  DynamicEnergySavingEn?: boolean;
  LineEliminationLength?: number;
  OpenSpeed?: number;
  PerDriverMode?: number;
  PerDriverTimeSetting?: number;
  OpentestThresholdValue?: number;
  LowGrayGoodLevel?: number;
  SetWeakup?: number;
}
export interface ChipCFD325AExtendProperty extends ChipCFD325AExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD325AExtendProperty';
}
export interface ChipCFD325AExtendPropertyEncoded extends ChipCFD325AExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD325AExtendProperty';
}
