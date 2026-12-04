import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD955AExtendPropertyBase: t.Type<
  ChipCFD955AExtendPropertyBase,
  ChipCFD955AExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #3697
      ChipLibVersion: common.UInt8, // #3699
      FirstRegValue: common.UInt16, // #3701
      SecondRegValue: common.UInt16, // #3703
      ThirdRegValue: common.UInt16, // #3705
      FourthRegValue: common.UInt16, // #3707
      FifthRegValue: common.UInt16, // #3709
      SixthRegValue: common.UInt16, // #3711
      SeventhRegValue: common.UInt16, // #3713
      RefreshRate: common.UInt8, // #3715
      ScanNumSetting: common.UInt8, // #3727
      CurrentGain: common.UInt8, // #3739
      LowAshEnhanceUniformity: common.UInt8, // #3751
      LineBlankStrength: common.UInt8, // #3763
      OutputResponse: common.UInt8, // #3775
      PerDriverCycleNumSetting: common.UInt8, // #3787
      LineBlankEnhanceModeEn: common.Bool, // #3799
      CoupledOutputShift: common.UInt8, // #3811
      OpenTestPointAdjust: common.UInt8, // #3823
      CouplingOptimizationEn: common.Bool, // #3835
      LowGrayCompsentionTimeSettingMode: common.UInt8, // #3847
      CouplingRangeAdjust: common.UInt8, // #3859
      PerDriverEnable: common.Bool, // #3871
      PWMGraySetting: common.UInt8, // #3883
      OpenProtectEnable: common.Bool, // #3895
      ScanMode: common.UInt8, // #3907
      LowGrayPulseWidthCompensation: common.UInt8, // #3919
      PLLFreqDivision: common.UInt8, // #3931
      PLLFreqDoubling: common.UInt8, // #3943
      CurrentGear: common.UInt8, // #3955
      LowGrayCompsentionStrength: common.UInt8, // #3967
      OpenDynamicTestEnable: common.Bool, // #3979
      CurrentCompsentionEnable: common.Bool, // #3991
      ConstantCurrentInflectionPoint: common.UInt8, // #4003
      DynamicEnergySavingEn: common.Bool, // #4015
      LineEliminationLength: common.UInt8, // #4027
      PerDriverMode: common.UInt8, // #4039
      PerDriverTimeSetting: common.UInt8, // #4051
      OpentestThresholdValue: common.UInt8, // #4063
      CurrentCompsentionGear: common.UInt8, // #4075
      SRAMSelectClock: common.UInt8, // #4087
      WakeUpSettings: common.UInt8, // #4099
    }),
  ],
  'ChipCFD955AExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD955AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD955A.decompiled.cs:3696
 */
export const ChipCFD955AExtendProperty: t.Type<
  ChipCFD955AExtendProperty,
  ChipCFD955AExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD955AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD955AExtendProperty') }),
  ],
  'ChipCFD955AExtendProperty',
);
export interface ChipCFD955AExtendPropertyBase extends ChipBaseExtendPropey {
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
  SRAMSelectClock?: number;
  WakeUpSettings?: number;
}
export interface ChipCFD955AExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
  SRAMSelectClock?: number;
  WakeUpSettings?: number;
}
export interface ChipCFD955AExtendProperty extends ChipCFD955AExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD955AExtendProperty';
}
export interface ChipCFD955AExtendPropertyEncoded extends ChipCFD955AExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD955AExtendProperty';
}
