import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipCFD325AExtendPropertyBase: t.Type<
  ChipCFD325AExtendPropertyBase,
  ChipCFD325AExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #2080
      ChipLibVersion: common.UInt8, // #2082
      FirstRegValue: common.UInt16, // #2084
      SecondRegValue: common.UInt16, // #2086
      ThirdRegValue: common.UInt16, // #2088
      FourthRegValue: common.UInt16, // #2090
      LowAshEnhanceUniformity: common.UInt8, // #2092
      LineBlankStrength: common.UInt8, // #2104
      LineBlankEnhanceModeEn: common.Bool, // #2117
      CouplingStrengthAdjust: common.UInt8, // #2129
      OpenTestPointAdjust: common.UInt8, // #2141
      CouplingOptimizationEn: common.Bool, // #2153
      CouplingRangeAdjust: common.UInt8, // #2169
      PerDriverEnable: common.Bool, // #2181
      OpenProtectEnable: common.Bool, // #2197
      ScanMode: common.UInt8, // #2213
      CurrentGear: common.UInt8, // #2225
      LowGrayCompsentionStrength: common.UInt8, // #2237
      OpenDynamicTestEnable: common.Bool, // #2249
      CurrentCompsentionEnable: common.Bool, // #2265
      ConstantCurrentInflectionPoint: common.UInt8, // #2281
      GclkDoubleLine: common.Bool, // #2309
      DynamicEnergySavingEn: common.Bool, // #2325
      LineEliminationLength: common.UInt8, // #2341
      OpenSpeed: common.UInt8, // #2353
      PerDriverMode: common.UInt8, // #2365
      PerDriverTimeSetting: common.UInt8, // #2377
      OpentestThresholdValue: common.UInt8, // #2389
      LowGrayGoodLevel: common.UInt8, // #2401
      SetWeakup: common.UInt8, // #2413
    }),
  ],
  'ChipCFD325AExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD325AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD325A.decompiled.cs:2077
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
export type ChipCFD325AExtendPropertyBaseEncoded = ChipCFD325AExtendPropertyBase;
export interface ChipCFD325AExtendProperty extends ChipCFD325AExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD325AExtendProperty';
}
export type ChipCFD325AExtendPropertyEncoded = ChipCFD325AExtendProperty;
