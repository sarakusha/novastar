import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTA8028RGBVExtendPropertyBase: t.Type<
  ChipTA8028RGBVExtendPropertyBase,
  ChipTA8028RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      VRedFirstReg3: common.UInt16, // #65
      IsUseNewModule: common.Bool, // #67
      ChipLibVersion: common.UInt8, // #69
      FirstDataLen: common.Int32, // #71
      FirstStartIndex: common.Int32, // #73
      FirstRegisterAddr: common.Int32, // #75
      SecondDataLen: common.Int32, // #77
      SecondStartIndex: common.Int32, // #79
      SecondRegisterAddr: common.Int32, // #81
      ThirdDataLen: common.Int32, // #83
      ThirdDataStartIndex: common.Int32, // #85
      ThirdRegisterAddr: common.Int32, // #87
      IsAdvancedMode: common.Bool, // #89
      IsOpenChannelCheck: common.Bool, // #101
      T1H: common.UInt16, // #113
      T0H: common.UInt16, // #125
      ForceDC: common.UInt16, // #137
      ClearPwm: common.UInt16, // #149
      CodeCycle: common.UInt16, // #161
      Sleep: common.UInt16, // #173
      RedGain: common.Int32, // #185
      GreenGain: common.Int32, // #197
      BlueGain: common.Int32, // #209
      VRedGain: common.Int32, // #221
      GainMappingScale: common.Int32,
    }),
  ],
  'ChipTA8028RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipTA8028RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.Chip_TA8028.decompiled.cs:49
 */
export const ChipTA8028RGBVExtendProperty: t.Type<
  ChipTA8028RGBVExtendProperty,
  ChipTA8028RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTA8028RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTA8028RGBVExtendProperty') }),
  ],
  'ChipTA8028RGBVExtendProperty',
);
export interface ChipTA8028RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RegValue: number[];
  VRedFirstReg3?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  IsAdvancedMode?: boolean;
  IsOpenChannelCheck?: boolean;
  T1H?: number;
  T0H?: number;
  ForceDC?: number;
  ClearPwm?: number;
  CodeCycle?: number;
  Sleep?: number;
  RedGain?: number;
  GreenGain?: number;
  BlueGain?: number;
  VRedGain?: number;
  GainMappingScale?: number;
}
export interface ChipTA8028RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegValue: number[];
  VRedFirstReg3?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  IsAdvancedMode?: boolean;
  IsOpenChannelCheck?: boolean;
  T1H?: number;
  T0H?: number;
  ForceDC?: number;
  ClearPwm?: number;
  CodeCycle?: number;
  Sleep?: number;
  RedGain?: number;
  GreenGain?: number;
  BlueGain?: number;
  VRedGain?: number;
  GainMappingScale?: number;
}
export interface ChipTA8028RGBVExtendProperty extends ChipTA8028RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipTA8028RGBVExtendProperty';
}
export interface ChipTA8028RGBVExtendPropertyEncoded extends ChipTA8028RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTA8028RGBVExtendProperty';
}
