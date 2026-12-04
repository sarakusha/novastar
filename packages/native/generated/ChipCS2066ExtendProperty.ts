import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCS2066ExtendPropertyBase: t.Type<
  ChipCS2066ExtendPropertyBase,
  ChipCS2066ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #5961
      ChipLibVersion: common.UInt8, // #5963
      FirstRegValue: common.UInt16, // #5965
      SecondRegValue: common.UInt16, // #5967
      ThirdRegValue: common.UInt16, // #5969
      FourthRegValue: common.UInt16, // #5971
      FifthRegValue: common.UInt16, // #5973
      SixthRegValue: common.UInt16, // #5975
      SeventhRegValue: common.UInt16, // #5977
      RefreshRate: common.UInt8, // #5979
      ScanNumSetting: common.UInt8, // #5991
      CurrentGain: common.UInt8, // #6003
      LowAshEnhanceUniformity: common.UInt8, // #6015
      LineBlankStrength: common.UInt8, // #6027
      OutputResponse: common.UInt8, // #6039
      PerDriverCycleNumSetting: common.UInt8, // #6051
      LineBlankEnhanceModeEn: common.Bool, // #6063
      CoupledOutputShift: common.UInt8, // #6075
      OpenTestPointAdjust: common.UInt8, // #6087
      CouplingOptimizationEn: common.Bool, // #6099
      LowGrayCompsentionTimeSettingMode: common.UInt8, // #6111
      CouplingRangeAdjust: common.UInt8, // #6123
      PerDriverEnable: common.Bool, // #6135
      PWMGraySetting: common.UInt8, // #6147
      OpenProtectEnable: common.Bool, // #6159
      ScanMode: common.UInt8, // #6171
      LowGrayPulseWidthCompensation: common.UInt8, // #6183
      PLLFreqDivision: common.UInt8, // #6195
      PLLFreqDoubling: common.UInt8, // #6207
      CurrentGear: common.UInt8, // #6219
      LowGrayCompsentionStrength: common.UInt8, // #6231
      OpenDynamicTestEnable: common.Bool, // #6243
      CurrentCompsentionEnable: common.Bool, // #6255
      ConstantCurrentInflectionPoint: common.UInt8, // #6267
      DynamicEnergySavingEn: common.Bool, // #6279
      LineEliminationLength: common.UInt8, // #6291
      PerDriverMode: common.UInt8, // #6303
      PerDriverTimeSetting: common.UInt8, // #6315
      OpentestThresholdValue: common.UInt8, // #6327
      CurrentCompsentionGear: common.UInt8, // #6339
      WakeUpSettings: common.UInt8, // #6351
    }),
  ],
  'ChipCS2066ExtendPropertyBase',
);
/**
 * Codec for {@link ChipCS2066ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCS2066.decompiled.cs:5960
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
export interface ChipCS2066ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipCS2066ExtendProperty extends ChipCS2066ExtendPropertyBase {
  '@_xsi:type'?: 'ChipCS2066ExtendProperty';
}
export interface ChipCS2066ExtendPropertyEncoded extends ChipCS2066ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCS2066ExtendProperty';
}
