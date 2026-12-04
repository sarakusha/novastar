import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipCFD8385ExtendPropertyBase: t.Type<
  ChipCFD8385ExtendPropertyBase,
  ChipCFD8385ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #3247
      ChipLibVersion: common.UInt8, // #3249
      FirstRegValue: common.UInt16, // #3251
      SecondRegValue: common.UInt16, // #3253
      ThirdRegValue: common.UInt16, // #3255
      FourthRegValue: common.UInt16, // #3257
      FifthRegValue: common.UInt16, // #3259
      SixthRegValue: common.UInt16, // #3261
      LowAshEnhanceUniformity: common.UInt8, // #3263
      SubField: common.UInt8, // #3275
      CurrentGain: common.UInt8, // #3287
      WrapBlankGrade: common.UInt8, // #3299
      CoupBlankGrade: common.UInt8, // #3311
      LineBlankrange: common.UInt8, // #3323
      OpenProtectEnable: common.Int32, // #3335
      OpenCircuitDetectionSuspends: common.Int32, // #3347
      CurrentGear: common.UInt8, // #3359
      ConstantCurrentInflectionPoint: common.UInt8, // #3371
      OpentestVoltage: common.UInt8, // #3383
      CouplingOptimizationMode: common.Int32, // #3395
      CouplingOptimizationStrength: common.UInt8, // #3407
      LowGrayCompsentionTime: common.Int32, // #3419
      LowGrayCompsentionStrength: common.Int32, // #3431
      CouplingOptimizationTime: common.Int32, // #3443
      DynamicEnergySavingEn: common.Bool, // #3455
      ScanMode: common.Bool, // #3467
      CouplingOptimizationEn: common.UInt8, // #3483
      CompsentionSetting: common.UInt8, // #3495
      CouplingBlankMode: common.Int32, // #3507
      LineFeedBlankMode: common.Int32, // #3519
      GrayStrength: common.Bool, // #3531
    }),
  ],
  'ChipCFD8385ExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD8385ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD8385.decompiled.cs:3244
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
export type ChipCFD8385ExtendPropertyBaseEncoded = ChipCFD8385ExtendPropertyBase;
export interface ChipCFD8385ExtendProperty extends ChipCFD8385ExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD8385ExtendProperty';
}
export type ChipCFD8385ExtendPropertyEncoded = ChipCFD8385ExtendProperty;
