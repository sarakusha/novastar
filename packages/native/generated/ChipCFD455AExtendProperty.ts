import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipCFD455AExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #3170
      ChipLibVersion: common.UInt8, // #3172
      FirstRegValue: common.UInt16, // #3174
      SecondRegValue: common.UInt16, // #3176
      ThirdRegValue: common.UInt16, // #3178
      FourthRegValue: common.UInt16, // #3180
      LowAshEnhanceUniformity: common.UInt8, // #3182
      LineBlankStrength: common.UInt8, // #3194
      LineBlankEnhanceModeEn: common.Bool, // #3207
      CouplingStrengthAdjust: common.UInt8, // #3219
      OpenTestPointAdjust: common.UInt8, // #3231
      CouplingOptimizationEn: common.Bool, // #3243
      LowGrayCompsentionTimeSettingMode: common.UInt8, // #3255
      CouplingRangeAdjust: common.UInt8, // #3267
      PerDriverEnable: common.Bool, // #3279
      OpenProtectEnable: common.Bool, // #3291
      ScanMode: common.UInt8, // #3303
      CurrentGear: common.UInt8, // #3315
      LowGrayCompsentionStrength: common.UInt8, // #3327
      OpenDynamicTestEnable: common.Bool, // #3339
      CurrentCompsentionEnable: common.Bool, // #3351
      ConstantCurrentInflectionPoint: common.UInt8, // #3363
      DynamicEnergySavingEn: common.Bool, // #3391
      LineEliminationLength: common.UInt8, // #3403
      PerDriverMode: common.UInt8, // #3415
      PerDriverTimeSetting: common.UInt8, // #3427
      OpentestThresholdValue: common.UInt8, // #3439
      LowGrayGoodLevel: common.UInt8, // #3451
      SetWeakup: common.UInt8, // #3463
    }),
  ],
  'ChipCFD455AExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD455AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD455A.decompiled.cs:3167
 */
export const ChipCFD455AExtendProperty = t.intersection(
  [
    ChipCFD455AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD455AExtendProperty') }),
  ],
  'ChipCFD455AExtendProperty',
);
export interface ChipCFD455AExtendProperty extends t.TypeOf<typeof ChipCFD455AExtendProperty> {}
