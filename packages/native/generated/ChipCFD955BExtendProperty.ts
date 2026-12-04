import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD955BExtendPropertyBase: t.Type<
  ChipCFD955BExtendPropertyBase,
  ChipCFD955BExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #3305
      ChipLibVersion: common.UInt8, // #3307
      FirstRegValue: common.UInt16, // #3309
      SecondRegValue: common.UInt16, // #3311
      ThirdRegValue: common.UInt16, // #3313
      FourthRegValue: common.UInt16, // #3315
      FifthRegValue: common.UInt16, // #3317
      SixthRegValue: common.UInt16, // #3319
      LowAshEnhanceUniformity: common.UInt8, // #3321
      SubField: common.UInt8, // #3333
      CurrentGain: common.UInt8, // #3345
      OpenLowGrayOptimize: common.Bool, // #3357
      WrapBlankGrade: common.UInt8, // #3369
      CoupBlankGrade: common.UInt8, // #3381
      LineBlankrange: common.UInt8, // #3393
      CoupBlankMode: common.UInt8, // #3405
      WrapBlankMode: common.UInt8, // #3417
      CurrentGear: common.UInt8, // #3429
      ConstantCurrentInflectionPoint: common.UInt8, // #3441
      OpentestVoltage: common.UInt8, // #3453
      PerDriverStrength: common.UInt8, // #3465
      PerDriverModeSet: common.UInt8, // #3477
      LowGrayCompsentionMode: common.Int32, // #3489
      LowGrayCompsentionStrength: common.UInt8, // #3502
      DynamicEnergySavingEn: common.Bool, // #3514
      WrapBlankStrengthMode: common.Bool, // #3526
      ScanMode: common.Bool, // #3542
      CouplingOptimizationEn: common.UInt8, // #3558
      CompsentionSetting: common.UInt8, // #3570
      GrayClkSelect: common.UInt8, // #3582
      BlankStrengthModeSet: common.UInt8, // #3594
      BlankStrengthGradeSet: common.UInt8, // #3606
      GrayStrength: common.Bool, // #3618
    }),
  ],
  'ChipCFD955BExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD955BExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD955B.decompiled.cs:3304
 */
export const ChipCFD955BExtendProperty: t.Type<
  ChipCFD955BExtendProperty,
  ChipCFD955BExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD955BExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD955BExtendProperty') }),
  ],
  'ChipCFD955BExtendProperty',
);
export interface ChipCFD955BExtendPropertyBase extends ChipBaseExtendPropey {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
  FifthRegValue?: number;
  SixthRegValue?: number;
  LowAshEnhanceUniformity?: number;
  SubField?: number;
  CurrentGain?: number;
  OpenLowGrayOptimize?: boolean;
  WrapBlankGrade?: number;
  CoupBlankGrade?: number;
  LineBlankrange?: number;
  CoupBlankMode?: number;
  WrapBlankMode?: number;
  CurrentGear?: number;
  ConstantCurrentInflectionPoint?: number;
  OpentestVoltage?: number;
  PerDriverStrength?: number;
  PerDriverModeSet?: number;
  LowGrayCompsentionMode?: number;
  LowGrayCompsentionStrength?: number;
  DynamicEnergySavingEn?: boolean;
  WrapBlankStrengthMode?: boolean;
  ScanMode?: boolean;
  CouplingOptimizationEn?: number;
  CompsentionSetting?: number;
  GrayClkSelect?: number;
  BlankStrengthModeSet?: number;
  BlankStrengthGradeSet?: number;
  GrayStrength?: boolean;
}
export interface ChipCFD955BExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
  FifthRegValue?: number;
  SixthRegValue?: number;
  LowAshEnhanceUniformity?: number;
  SubField?: number;
  CurrentGain?: number;
  OpenLowGrayOptimize?: boolean;
  WrapBlankGrade?: number;
  CoupBlankGrade?: number;
  LineBlankrange?: number;
  CoupBlankMode?: number;
  WrapBlankMode?: number;
  CurrentGear?: number;
  ConstantCurrentInflectionPoint?: number;
  OpentestVoltage?: number;
  PerDriverStrength?: number;
  PerDriverModeSet?: number;
  LowGrayCompsentionMode?: number;
  LowGrayCompsentionStrength?: number;
  DynamicEnergySavingEn?: boolean;
  WrapBlankStrengthMode?: boolean;
  ScanMode?: boolean;
  CouplingOptimizationEn?: number;
  CompsentionSetting?: number;
  GrayClkSelect?: number;
  BlankStrengthModeSet?: number;
  BlankStrengthGradeSet?: number;
  GrayStrength?: boolean;
}
export interface ChipCFD955BExtendProperty extends ChipCFD955BExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD955BExtendProperty';
}
export interface ChipCFD955BExtendPropertyEncoded extends ChipCFD955BExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD955BExtendProperty';
}
