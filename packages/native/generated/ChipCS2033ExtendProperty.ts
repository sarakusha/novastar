import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipCS2033ExtendPropertyBase: t.Type<
  ChipCS2033ExtendPropertyBase,
  ChipCS2033ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      FirstRegValue: common.withDefault(common.UInt16, 20480), // #2982
      SecondRegValue: common.withDefault(common.UInt16, 62093), // #2984
      ThirdRegValue: common.withDefault(common.UInt16, 7265), // #2986
      FourthRegValue: common.UInt16_0,
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #2978
      ChipLibVersion: common.UInt8, // #2988
      LowAshEnhanceUniformity: common.UInt8, // #2990
      LineBlankStrength: common.UInt8, // #3002
      LineBlankEnhanceModeEn: common.Bool, // #3015
      CouplingStrengthAdjust: common.UInt8, // #3027
      OpenTestPointAdjust: common.UInt8, // #3039
      CouplingOptimizationEn: common.Bool, // #3051
      LowGrayCompsentionTimeSettingMode: common.UInt8, // #3063
      CouplingRangeAdjust: common.UInt8, // #3075
      PerDriverEnable: common.Bool, // #3087
      OpenProtectEnable: common.Bool, // #3099
      ScanMode: common.UInt8, // #3111
      CurrentGear: common.UInt8, // #3123
      LowGrayCompsentionStrength: common.UInt8, // #3135
      OpenDynamicTestEnable: common.Bool, // #3147
      CurrentCompsentionEnable: common.Bool, // #3159
      ConstantCurrentInflectionPoint: common.UInt8, // #3171
      DynamicEnergySavingEn: common.Bool, // #3199
      LineEliminationLength: common.UInt8, // #3211
      OutputResponse: common.UInt8, // #3223
      PerDriverMode: common.UInt8, // #3235
      PerDriverTimeSetting: common.UInt8, // #3247
      OpentestThresholdValue: common.UInt8, // #3259
      CurrentCompsentionGear: common.UInt8,
    }),
  ],
  'ChipCS2033ExtendPropertyBase',
);
/**
 * Codec for {@link ChipCS2033ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCS2033.decompiled.cs:2975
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
export type ChipCS2033ExtendPropertyBaseEncoded = ChipCS2033ExtendPropertyBase;
export interface ChipCS2033ExtendProperty extends ChipCS2033ExtendPropertyBase {
  '@_xsi:type'?: 'ChipCS2033ExtendProperty';
}
export type ChipCS2033ExtendPropertyEncoded = ChipCS2033ExtendProperty;
