import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipCFD955BExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #3274
      ChipLibVersion: common.UInt8, // #3276
      FirstRegValue: common.UInt16, // #3278
      SecondRegValue: common.UInt16, // #3280
      ThirdRegValue: common.UInt16, // #3282
      FourthRegValue: common.UInt16, // #3284
      FifthRegValue: common.UInt16, // #3286
      SixthRegValue: common.UInt16, // #3288
      LowAshEnhanceUniformity: common.UInt8, // #3290
      SubField: common.UInt8, // #3302
      CurrentGain: common.UInt8, // #3314
      WrapBlankGrade: common.UInt8, // #3326
      CoupBlankGrade: common.UInt8, // #3338
      LineBlankrange: common.UInt8, // #3350
      CoupBlankMode: common.UInt8, // #3362
      WrapBlankMode: common.UInt8, // #3374
      CurrentGear: common.UInt8, // #3386
      ConstantCurrentInflectionPoint: common.UInt8, // #3398
      OpentestVoltage: common.UInt8, // #3410
      PerDriverStrength: common.UInt8, // #3422
      PerDriverModeSet: common.UInt8, // #3434
      LowGrayCompsentionMode: common.Int32, // #3446
      LowGrayCompsentionStrength: common.UInt8, // #3459
      DynamicEnergySavingEn: common.Bool, // #3471
      WrapBlankStrengthMode: common.Bool, // #3483
      ScanMode: common.Bool, // #3499
      CouplingOptimizationEn: common.UInt8, // #3515
      CompsentionSetting: common.UInt8, // #3527
      GrayClkSelect: common.UInt8, // #3539
      BlankStrengthModeSet: common.UInt8, // #3551
      BlankStrengthGradeSet: common.UInt8, // #3563
      GrayStrength: common.Bool, // #3575
    }),
  ],
  'ChipCFD955BExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD955BExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD955B.decompiled.cs:3271
 */
export const ChipCFD955BExtendProperty = t.intersection(
  [
    ChipCFD955BExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD955BExtendProperty') }),
  ],
  'ChipCFD955BExtendProperty',
);
export interface ChipCFD955BExtendProperty extends t.TypeOf<typeof ChipCFD955BExtendProperty> {}
