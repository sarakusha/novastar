import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD8385ExtendPropertyBase: t.Type<
  ChipCFD8385ExtendPropertyBase,
  ChipCFD8385ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
      OpenLowGrayOptimize: common.Bool, // #3326
      WrapBlankGrade: common.UInt8, // #3338
      CoupBlankGrade: common.UInt8, // #3350
      LineBlankrange: common.UInt8, // #3362
      OpenProtectEnable: common.Int32, // #3374
      OpenCircuitDetectionSuspends: common.Int32, // #3386
      CurrentGear: common.UInt8, // #3398
      ConstantCurrentInflectionPoint: common.UInt8, // #3410
      OpentestVoltage: common.UInt8, // #3422
      CouplingOptimizationMode: common.Int32, // #3434
      CouplingOptimizationStrength: common.UInt8, // #3446
      LowGrayCompsentionTime: common.Int32, // #3458
      LowGrayCompsentionStrength: common.Int32, // #3470
      CouplingOptimizationTime: common.Int32, // #3482
      DynamicEnergySavingEn: common.Bool, // #3494
      ScanMode: common.Bool, // #3506
      CouplingOptimizationEn: common.UInt8, // #3522
      CompsentionSetting: common.UInt8, // #3534
      CouplingBlankMode: common.Int32, // #3546
      LineFeedBlankMode: common.Int32, // #3558
      GrayStrength: common.Bool, // #3570
    }),
  ],
  'ChipCFD8385ExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD8385ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD8385.decompiled.cs:3273
 */
export const ChipCFD8385ExtendProperty: t.Type<
  ChipCFD8385ExtendProperty,
  ChipCFD8385ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD8385ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD8385ExtendProperty') }),
  ],
  'ChipCFD8385ExtendProperty',
);
export interface ChipCFD8385ExtendPropertyBase extends ChipBaseExtendPropey {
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
  OpenProtectEnable?: number;
  OpenCircuitDetectionSuspends?: number;
  CurrentGear?: number;
  ConstantCurrentInflectionPoint?: number;
  OpentestVoltage?: number;
  CouplingOptimizationMode?: number;
  CouplingOptimizationStrength?: number;
  LowGrayCompsentionTime?: number;
  LowGrayCompsentionStrength?: number;
  CouplingOptimizationTime?: number;
  DynamicEnergySavingEn?: boolean;
  ScanMode?: boolean;
  CouplingOptimizationEn?: number;
  CompsentionSetting?: number;
  CouplingBlankMode?: number;
  LineFeedBlankMode?: number;
  GrayStrength?: boolean;
}
export interface ChipCFD8385ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
  OpenProtectEnable?: number;
  OpenCircuitDetectionSuspends?: number;
  CurrentGear?: number;
  ConstantCurrentInflectionPoint?: number;
  OpentestVoltage?: number;
  CouplingOptimizationMode?: number;
  CouplingOptimizationStrength?: number;
  LowGrayCompsentionTime?: number;
  LowGrayCompsentionStrength?: number;
  CouplingOptimizationTime?: number;
  DynamicEnergySavingEn?: boolean;
  ScanMode?: boolean;
  CouplingOptimizationEn?: number;
  CompsentionSetting?: number;
  CouplingBlankMode?: number;
  LineFeedBlankMode?: number;
  GrayStrength?: boolean;
}
export interface ChipCFD8385ExtendProperty extends ChipCFD8385ExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD8385ExtendProperty';
}
export interface ChipCFD8385ExtendPropertyEncoded extends ChipCFD8385ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD8385ExtendProperty';
}
