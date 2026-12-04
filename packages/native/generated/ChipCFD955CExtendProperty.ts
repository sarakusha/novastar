import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD955CExtendPropertyBase: t.Type<
  ChipCFD955CExtendPropertyBase,
  ChipCFD955CExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3130
      ChipLibVersion: common.UInt8, // #3134
      LowAshEnhanceUniformity: common.UInt8, // #3136
      CurrentGain: common.UInt8, // #3148
      WrapBlankGrade: common.UInt8, // #3160
      CoupBlankGrade: common.UInt8, // #3172
      Blankrange: common.UInt8, // #3184
      OpenProtectEn: common.Bool, // #3196
      BadPointTestEn: common.Bool, // #3208
      CurrentGear: common.UInt8, // #3220
      ConstantCurrentInflectionPoint: common.UInt8, // #3232
      OpentestVoltage: common.UInt8, // #3244
      CoupOptimizationMode: common.UInt8, // #3256
      CoupOptimizationStrength: common.UInt8, // #3268
      LowGrayCompsentionTime: common.UInt8, // #3280
      LowGrayCompsentionStrength: common.UInt8, // #3292
      CoupOptimizationTime: common.UInt8, // #3304
      DynamicEnergySavingEn: common.Bool, // #3316
      ScanMode: common.Bool, // #3328
      PWMStartSeting: common.UInt8, // #3340
      CompsentionSetting: common.UInt8, // #3352
      CoupBlankMode: common.UInt8,
    }),
  ],
  'ChipCFD955CExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD955CExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD955C.decompiled.cs:3127
 */
export const ChipCFD955CExtendProperty: t.Type<
  ChipCFD955CExtendProperty,
  ChipCFD955CExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD955CExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD955CExtendProperty') }),
  ],
  'ChipCFD955CExtendProperty',
);
export interface ChipCFD955CExtendPropertyBase extends ChipBaseExtendPropey {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RegisterArray: number[];
  LowAshEnhanceUniformity?: number;
  CurrentGain?: number;
  WrapBlankGrade?: number;
  CoupBlankGrade?: number;
  Blankrange?: number;
  OpenProtectEn?: boolean;
  BadPointTestEn?: boolean;
  CurrentGear?: number;
  ConstantCurrentInflectionPoint?: number;
  OpentestVoltage?: number;
  CoupOptimizationMode?: number;
  CoupOptimizationStrength?: number;
  LowGrayCompsentionTime?: number;
  LowGrayCompsentionStrength?: number;
  CoupOptimizationTime?: number;
  DynamicEnergySavingEn?: boolean;
  ScanMode?: boolean;
  PWMStartSeting?: number;
  CompsentionSetting?: number;
  CoupBlankMode?: number;
}
export interface ChipCFD955CExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RegisterArray: number[];
  LowAshEnhanceUniformity?: number;
  CurrentGain?: number;
  WrapBlankGrade?: number;
  CoupBlankGrade?: number;
  Blankrange?: number;
  OpenProtectEn?: boolean;
  BadPointTestEn?: boolean;
  CurrentGear?: number;
  ConstantCurrentInflectionPoint?: number;
  OpentestVoltage?: number;
  CoupOptimizationMode?: number;
  CoupOptimizationStrength?: number;
  LowGrayCompsentionTime?: number;
  LowGrayCompsentionStrength?: number;
  CoupOptimizationTime?: number;
  DynamicEnergySavingEn?: boolean;
  ScanMode?: boolean;
  PWMStartSeting?: number;
  CompsentionSetting?: number;
  CoupBlankMode?: number;
}
export interface ChipCFD955CExtendProperty extends ChipCFD955CExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD955CExtendProperty';
}
export interface ChipCFD955CExtendPropertyEncoded extends ChipCFD955CExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD955CExtendProperty';
}
