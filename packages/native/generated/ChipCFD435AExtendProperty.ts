import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipCFD435AExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #3782
      ChipLibVersion: common.UInt8, // #3784
      FirstRegValue: common.UInt16, // #3786
      SecondRegValue: common.UInt16, // #3788
      ThirdRegValue: common.UInt16, // #3790
      FourthRegValue: common.UInt16, // #3792
      LowAshEnhanceUniformity: common.UInt8, // #3794
      LineBlankStrength: common.UInt8, // #3806
      LineBlankEnhanceModeEn: common.Bool, // #3819
      CouplingStrengthAdjust: common.UInt8, // #3831
      OpenTestPointAdjust: common.UInt8, // #3843
      CouplingOptimizationEn: common.Bool, // #3855
      LowGrayCompsentionTimeSettingMode: common.UInt8, // #3867
      CouplingRangeAdjust: common.UInt8, // #3879
      PerDriverEnable: common.Bool, // #3891
      OpenProtectEnable: common.Bool, // #3903
      ScanMode: common.UInt8, // #3915
      CurrentGear: common.UInt8, // #3927
      LowGrayCompsentionStrength: common.UInt8, // #3939
      OpenDynamicTestEnable: common.Bool, // #3951
      CurrentCompsentionEnable: common.Bool, // #3963
      ConstantCurrentInflectionPoint: common.UInt8, // #3975
      DynamicEnergySavingEn: common.Bool, // #4003
      LineEliminationLength: common.UInt8, // #4015
      OutputResponse: common.UInt8, // #4027
      PerDriverMode: common.UInt8, // #4039
      PerDriverTimeSetting: common.UInt8, // #4051
      OpentestThresholdValue: common.UInt8, // #4063
      LowGrayGoodLevel: common.UInt8, // #4075
      SetWeakup: common.UInt8, // #4087
    }),
  ],
  'ChipCFD435AExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD435AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD435A.decompiled.cs:3779
 */
export const ChipCFD435AExtendProperty = t.intersection(
  [
    ChipCFD435AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD435AExtendProperty') }),
  ],
  'ChipCFD435AExtendProperty',
);
export interface ChipCFD435AExtendProperty extends t.TypeOf<typeof ChipCFD435AExtendProperty> {}
