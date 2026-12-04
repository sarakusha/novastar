import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD435AExtendPropertyBase: t.Type<
  ChipCFD435AExtendPropertyBase,
  ChipCFD435AExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #3795
      ChipLibVersion: common.UInt8, // #3797
      FirstRegValue: common.UInt16, // #3799
      SecondRegValue: common.UInt16, // #3801
      ThirdRegValue: common.UInt16, // #3803
      FourthRegValue: common.UInt16, // #3805
      LowAshEnhanceUniformity: common.UInt8, // #3807
      LineBlankStrength: common.UInt8, // #3819
      LineBlankEnhanceModeEn: common.Bool, // #3832
      CouplingStrengthAdjust: common.UInt8, // #3844
      OpenTestPointAdjust: common.UInt8, // #3856
      CouplingOptimizationEn: common.Bool, // #3868
      LowGrayCompsentionTimeSettingMode: common.UInt8, // #3880
      CouplingRangeAdjust: common.UInt8, // #3892
      PerDriverEnable: common.Bool, // #3904
      OpenProtectEnable: common.Bool, // #3916
      ScanMode: common.UInt8, // #3928
      CurrentGear: common.UInt8, // #3940
      LowGrayCompsentionStrength: common.UInt8, // #3952
      OpenDynamicTestEnable: common.Bool, // #3964
      CurrentCompsentionEnable: common.Bool, // #3976
      ConstantCurrentInflectionPoint: common.UInt8, // #3988
      DynamicEnergySavingEn: common.Bool, // #4016
      LineEliminationLength: common.UInt8, // #4028
      OutputResponse: common.UInt8, // #4040
      PerDriverMode: common.UInt8, // #4052
      PerDriverTimeSetting: common.UInt8, // #4064
      OpentestThresholdValue: common.UInt8, // #4076
      LowGrayGoodLevel: common.UInt8, // #4088
      SetWeakup: common.UInt8, // #4100
    }),
  ],
  'ChipCFD435AExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD435AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD435A.decompiled.cs:3794
 */
export const ChipCFD435AExtendProperty: t.Type<
  ChipCFD435AExtendProperty,
  ChipCFD435AExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD435AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD435AExtendProperty') }),
  ],
  'ChipCFD435AExtendProperty',
);
export interface ChipCFD435AExtendPropertyBase extends ChipBaseExtendPropey {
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
  OutputResponse?: number;
  PerDriverMode?: number;
  PerDriverTimeSetting?: number;
  OpentestThresholdValue?: number;
  LowGrayGoodLevel?: number;
  SetWeakup?: number;
}
export interface ChipCFD435AExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
  OutputResponse?: number;
  PerDriverMode?: number;
  PerDriverTimeSetting?: number;
  OpentestThresholdValue?: number;
  LowGrayGoodLevel?: number;
  SetWeakup?: number;
}
export interface ChipCFD435AExtendProperty extends ChipCFD435AExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD435AExtendProperty';
}
export interface ChipCFD435AExtendPropertyEncoded extends ChipCFD435AExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD435AExtendProperty';
}
