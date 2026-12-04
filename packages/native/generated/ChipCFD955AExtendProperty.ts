import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipCFD955AExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #3659
      ChipLibVersion: common.UInt8, // #3661
      FirstRegValue: common.UInt16, // #3663
      SecondRegValue: common.UInt16, // #3665
      ThirdRegValue: common.UInt16, // #3667
      FourthRegValue: common.UInt16, // #3669
      FifthRegValue: common.UInt16, // #3671
      SixthRegValue: common.UInt16, // #3673
      SeventhRegValue: common.UInt16, // #3675
      RefreshRate: common.UInt8, // #3677
      ScanNumSetting: common.UInt8, // #3689
      CurrentGain: common.UInt8, // #3701
      LowAshEnhanceUniformity: common.UInt8, // #3713
      LineBlankStrength: common.UInt8, // #3725
      OutputResponse: common.UInt8, // #3737
      PerDriverCycleNumSetting: common.UInt8, // #3749
      LineBlankEnhanceModeEn: common.Bool, // #3761
      CoupledOutputShift: common.UInt8, // #3773
      OpenTestPointAdjust: common.UInt8, // #3785
      CouplingOptimizationEn: common.Bool, // #3797
      LowGrayCompsentionTimeSettingMode: common.UInt8, // #3809
      CouplingRangeAdjust: common.UInt8, // #3821
      PerDriverEnable: common.Bool, // #3833
      PWMGraySetting: common.UInt8, // #3845
      OpenProtectEnable: common.Bool, // #3857
      ScanMode: common.UInt8, // #3869
      LowGrayPulseWidthCompensation: common.UInt8, // #3881
      PLLFreqDivision: common.UInt8, // #3893
      PLLFreqDoubling: common.UInt8, // #3905
      CurrentGear: common.UInt8, // #3917
      LowGrayCompsentionStrength: common.UInt8, // #3929
      OpenDynamicTestEnable: common.Bool, // #3941
      CurrentCompsentionEnable: common.Bool, // #3953
      ConstantCurrentInflectionPoint: common.UInt8, // #3965
      DynamicEnergySavingEn: common.Bool, // #3977
      LineEliminationLength: common.UInt8, // #3989
      PerDriverMode: common.UInt8, // #4001
      PerDriverTimeSetting: common.UInt8, // #4013
      OpentestThresholdValue: common.UInt8, // #4025
      CurrentCompsentionGear: common.UInt8, // #4037
      SRAMSelectClock: common.UInt8, // #4049
      WakeUpSettings: common.UInt8, // #4061
    }),
  ],
  'ChipCFD955AExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD955AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD955A.decompiled.cs:3656
 */
export const ChipCFD955AExtendProperty = t.intersection(
  [
    ChipCFD955AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD955AExtendProperty') }),
  ],
  'ChipCFD955AExtendProperty',
);
export interface ChipCFD955AExtendProperty extends t.TypeOf<typeof ChipCFD955AExtendProperty> {}
