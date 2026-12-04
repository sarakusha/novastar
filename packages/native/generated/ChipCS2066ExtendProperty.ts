import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipCS2066ExtendPropertyBase: t.Type<
  ChipCS2066ExtendPropertyBase,
  ChipCS2066ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #5946
      ChipLibVersion: common.UInt8, // #5948
      FirstRegValue: common.UInt16, // #5950
      SecondRegValue: common.UInt16, // #5952
      ThirdRegValue: common.UInt16, // #5954
      FourthRegValue: common.UInt16, // #5956
      FifthRegValue: common.UInt16, // #5958
      SixthRegValue: common.UInt16, // #5960
      SeventhRegValue: common.UInt16, // #5962
      RefreshRate: common.UInt8, // #5964
      ScanNumSetting: common.UInt8, // #5976
      CurrentGain: common.UInt8, // #5988
      LowAshEnhanceUniformity: common.UInt8, // #6000
      LineBlankStrength: common.UInt8, // #6012
      OutputResponse: common.UInt8, // #6024
      PerDriverCycleNumSetting: common.UInt8, // #6036
      LineBlankEnhanceModeEn: common.Bool, // #6048
      CoupledOutputShift: common.UInt8, // #6060
      OpenTestPointAdjust: common.UInt8, // #6072
      CouplingOptimizationEn: common.Bool, // #6084
      LowGrayCompsentionTimeSettingMode: common.UInt8, // #6096
      CouplingRangeAdjust: common.UInt8, // #6108
      PerDriverEnable: common.Bool, // #6120
      PWMGraySetting: common.UInt8, // #6132
      OpenProtectEnable: common.Bool, // #6144
      ScanMode: common.UInt8, // #6156
      LowGrayPulseWidthCompensation: common.UInt8, // #6168
      PLLFreqDivision: common.UInt8, // #6180
      PLLFreqDoubling: common.UInt8, // #6192
      CurrentGear: common.UInt8, // #6204
      LowGrayCompsentionStrength: common.UInt8, // #6216
      OpenDynamicTestEnable: common.Bool, // #6228
      CurrentCompsentionEnable: common.Bool, // #6240
      ConstantCurrentInflectionPoint: common.UInt8, // #6252
      DynamicEnergySavingEn: common.Bool, // #6264
      LineEliminationLength: common.UInt8, // #6276
      PerDriverMode: common.UInt8, // #6288
      PerDriverTimeSetting: common.UInt8, // #6300
      OpentestThresholdValue: common.UInt8, // #6312
      CurrentCompsentionGear: common.UInt8, // #6324
      WakeUpSettings: common.UInt8, // #6336
    }),
  ],
  'ChipCS2066ExtendPropertyBase',
);
/**
 * Codec for {@link ChipCS2066ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCS2066.decompiled.cs:5943
 */
export const ChipCS2066ExtendProperty: t.Type<
  ChipCS2066ExtendProperty,
  ChipCS2066ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCS2066ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCS2066ExtendProperty') }),
  ],
  'ChipCS2066ExtendProperty',
);
export interface ChipCS2066ExtendPropertyBase extends ChipBaseExtendPropey {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
  FifthRegValue?: number;
  SixthRegValue?: number;
  SeventhRegValue?: number;
  RefreshRate?: number;
  ScanNumSetting?: number;
  CurrentGain?: number;
  LowAshEnhanceUniformity?: number;
  LineBlankStrength?: number;
  OutputResponse?: number;
  PerDriverCycleNumSetting?: number;
  LineBlankEnhanceModeEn?: boolean;
  CoupledOutputShift?: number;
  OpenTestPointAdjust?: number;
  CouplingOptimizationEn?: boolean;
  LowGrayCompsentionTimeSettingMode?: number;
  CouplingRangeAdjust?: number;
  PerDriverEnable?: boolean;
  PWMGraySetting?: number;
  OpenProtectEnable?: boolean;
  ScanMode?: number;
  LowGrayPulseWidthCompensation?: number;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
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
  CurrentCompsentionGear?: number;
  WakeUpSettings?: number;
}
export type ChipCS2066ExtendPropertyBaseEncoded = ChipCS2066ExtendPropertyBase;
export interface ChipCS2066ExtendProperty extends ChipCS2066ExtendPropertyBase {
  '@_xsi:type'?: 'ChipCS2066ExtendProperty';
}
export type ChipCS2066ExtendPropertyEncoded = ChipCS2066ExtendProperty;
