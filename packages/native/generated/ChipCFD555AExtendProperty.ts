import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD555AExtendPropertyBase: t.Type<
  ChipCFD555AExtendPropertyBase,
  ChipCFD555AExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #4450
      ChipLibVersion: common.UInt8, // #4452
      FirstRegValue: common.UInt16, // #4454
      SecondRegValue: common.UInt16, // #4456
      ThirdRegValue: common.UInt16, // #4458
      FourthRegValue: common.UInt16, // #4460
      FifthRegValue: common.UInt16, // #4462
      SixthRegValue: common.UInt16, // #4464
      SeventhRegValue: common.UInt16, // #4466
      RefreshRate: common.UInt8, // #4468
      ScanNumSetting: common.UInt8, // #4480
      CurrentGain: common.UInt8, // #4492
      LowAshEnhanceUniformity: common.UInt8, // #4504
      LineBlankStrength: common.UInt8, // #4516
      OutputResponse: common.UInt8, // #4528
      PerDriverCycleNumSetting: common.UInt8, // #4540
      LineBlankEnhanceModeEn: common.Bool, // #4552
      CoupledOutputShift: common.UInt8, // #4564
      OpenTestPointAdjust: common.UInt8, // #4576
      CouplingOptimizationEn: common.Bool, // #4588
      LowGrayCompsentionTimeSettingMode: common.UInt8, // #4600
      CouplingRangeAdjust: common.UInt8, // #4612
      PerDriverEnable: common.Bool, // #4624
      PWMGraySetting: common.UInt8, // #4636
      OpenProtectEnable: common.Bool, // #4648
      ScanMode: common.UInt8, // #4660
      LowGrayPulseWidthCompensation: common.UInt8, // #4672
      PLLFreqDivision: common.UInt8, // #4684
      PLLFreqDoubling: common.UInt8, // #4696
      CurrentGear: common.UInt8, // #4708
      LowGrayCompsentionStrength: common.UInt8, // #4720
      OpenDynamicTestEnable: common.Bool, // #4732
      CurrentCompsentionEnable: common.Bool, // #4744
      ConstantCurrentInflectionPoint: common.UInt8, // #4756
      DynamicEnergySavingEn: common.Bool, // #4768
      LineEliminationLength: common.UInt8, // #4780
      PerDriverMode: common.UInt8, // #4792
      PerDriverTimeSetting: common.UInt8, // #4804
      OpentestThresholdValue: common.UInt8, // #4816
      CurrentCompsentionGear: common.UInt8, // #4828
      WakeUpSettings: common.UInt8, // #4840
    }),
  ],
  'ChipCFD555AExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD555AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD555A.decompiled.cs:4449
 */
export const ChipCFD555AExtendProperty: t.Type<
  ChipCFD555AExtendProperty,
  ChipCFD555AExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD555AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD555AExtendProperty') }),
  ],
  'ChipCFD555AExtendProperty',
);
export interface ChipCFD555AExtendPropertyBase extends ChipBaseExtendPropey {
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
export interface ChipCFD555AExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipCFD555AExtendProperty extends ChipCFD555AExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD555AExtendProperty';
}
export interface ChipCFD555AExtendPropertyEncoded extends ChipCFD555AExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD555AExtendProperty';
}
