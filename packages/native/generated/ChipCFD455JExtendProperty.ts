import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD455JExtendPropertyBase: t.Type<
  ChipCFD455JExtendPropertyBase,
  ChipCFD455JExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #2945
      ChipLibVersion: common.UInt8, // #2947
      FirstRegValue: common.UInt16, // #2949
      SecondRegValue: common.UInt16, // #2951
      ThirdRegValue: common.UInt16, // #2953
      FourthRegValue: common.UInt16, // #2955
      FifthRegValue: common.UInt16, // #2957
      SixthRegValue: common.UInt16, // #2959
      LowAshEnhanceUniformity: common.UInt8, // #2961
      SubField: common.UInt8, // #2973
      CurrentGain: common.UInt8, // #2985
      OpenLowGrayOptimize: common.Bool, // #2997
      WrapBlankGrade: common.UInt8, // #3009
      CoupBlankGrade: common.UInt8, // #3021
      LineBlankrange: common.UInt8, // #3033
      OpenProtectEnable: common.Bool, // #3045
      OpenCircuitDetectionSuspends: common.Int32, // #3057
      CurrentGear: common.UInt8, // #3069
      ConstantCurrentInflectionPoint: common.UInt8, // #3081
      OpentestVoltage: common.UInt8, // #3093
      CouplingOptimizationMode: common.Int32, // #3105
      CouplingOptimizationStrength: common.UInt8, // #3117
      LowGrayCompsentionTime: common.Int32, // #3129
      LowGrayCompsentionStrength: common.Int32, // #3141
      CouplingOptimizationTime: common.Int32, // #3153
      DynamicEnergySavingEn: common.Bool, // #3165
      ScanMode: common.Bool, // #3177
      CouplingOptimization: common.UInt8, // #3189
      CompsentionSetting: common.UInt8, // #3201
      CouplingBlankMode: common.Int32, // #3213
      GrayStrength: common.Bool, // #3225
    }),
  ],
  'ChipCFD455JExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD455JExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD455J.decompiled.cs:2944
 */
export const ChipCFD455JExtendProperty: t.Type<
  ChipCFD455JExtendProperty,
  ChipCFD455JExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD455JExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD455JExtendProperty') }),
  ],
  'ChipCFD455JExtendProperty',
);
export interface ChipCFD455JExtendPropertyBase extends ChipBaseExtendPropey {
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
  OpenProtectEnable?: boolean;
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
  CouplingOptimization?: number;
  CompsentionSetting?: number;
  CouplingBlankMode?: number;
  GrayStrength?: boolean;
}
export interface ChipCFD455JExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
  OpenProtectEnable?: boolean;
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
  CouplingOptimization?: number;
  CompsentionSetting?: number;
  CouplingBlankMode?: number;
  GrayStrength?: boolean;
}
export interface ChipCFD455JExtendProperty extends ChipCFD455JExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD455JExtendProperty';
}
export interface ChipCFD455JExtendPropertyEncoded extends ChipCFD455JExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD455JExtendProperty';
}
