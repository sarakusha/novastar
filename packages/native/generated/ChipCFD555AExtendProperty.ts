import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipCFD555AExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #4438
      ChipLibVersion: common.UInt8, // #4440
      FirstRegValue: common.UInt16, // #4442
      SecondRegValue: common.UInt16, // #4444
      ThirdRegValue: common.UInt16, // #4446
      FourthRegValue: common.UInt16, // #4448
      FifthRegValue: common.UInt16, // #4450
      SixthRegValue: common.UInt16, // #4452
      SeventhRegValue: common.UInt16, // #4454
      RefreshRate: common.UInt8, // #4456
      ScanNumSetting: common.UInt8, // #4468
      CurrentGain: common.UInt8, // #4480
      LowAshEnhanceUniformity: common.UInt8, // #4492
      LineBlankStrength: common.UInt8, // #4504
      OutputResponse: common.UInt8, // #4516
      PerDriverCycleNumSetting: common.UInt8, // #4528
      LineBlankEnhanceModeEn: common.Bool, // #4540
      CoupledOutputShift: common.UInt8, // #4552
      OpenTestPointAdjust: common.UInt8, // #4564
      CouplingOptimizationEn: common.Bool, // #4576
      LowGrayCompsentionTimeSettingMode: common.UInt8, // #4588
      CouplingRangeAdjust: common.UInt8, // #4600
      PerDriverEnable: common.Bool, // #4612
      PWMGraySetting: common.UInt8, // #4624
      OpenProtectEnable: common.Bool, // #4636
      ScanMode: common.UInt8, // #4648
      LowGrayPulseWidthCompensation: common.UInt8, // #4660
      PLLFreqDivision: common.UInt8, // #4672
      PLLFreqDoubling: common.UInt8, // #4684
      CurrentGear: common.UInt8, // #4696
      LowGrayCompsentionStrength: common.UInt8, // #4708
      OpenDynamicTestEnable: common.Bool, // #4720
      CurrentCompsentionEnable: common.Bool, // #4732
      ConstantCurrentInflectionPoint: common.UInt8, // #4744
      DynamicEnergySavingEn: common.Bool, // #4756
      LineEliminationLength: common.UInt8, // #4768
      PerDriverMode: common.UInt8, // #4780
      PerDriverTimeSetting: common.UInt8, // #4792
      OpentestThresholdValue: common.UInt8, // #4804
      CurrentCompsentionGear: common.UInt8, // #4816
      WakeUpSettings: common.UInt8, // #4828
    }),
  ],
  'ChipCFD555AExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD555AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD555A.decompiled.cs:4435
 */
export const ChipCFD555AExtendProperty = t.intersection(
  [
    ChipCFD555AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD555AExtendProperty') }),
  ],
  'ChipCFD555AExtendProperty',
);
export interface ChipCFD555AExtendProperty extends t.TypeOf<typeof ChipCFD555AExtendProperty> {}
