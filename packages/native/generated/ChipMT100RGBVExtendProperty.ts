import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMT100RGBVExtendPropertyBase: t.Type<
  ChipMT100RGBVExtendPropertyBase,
  ChipMT100RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      VRedFirstReg3: common.UInt16, // #61
      IsUseNewModule: common.Bool, // #63
      ChipLibVersion: common.UInt8, // #65
      FirstDataLen: common.Int32, // #67
      FirstStartIndex: common.Int32, // #69
      FirstRegisterAddr: common.Int32, // #71
      ThirdDataLen: common.Int32, // #73
      ThirdDataStartIndex: common.Int32, // #75
      ThirdRegisterAddr: common.Int32, // #77
      IsAdvancedMode: common.Bool, // #79
      IsOpenChannelCheck: common.Bool, // #91
      T1H: common.UInt16, // #103
      T0H: common.UInt16, // #115
      OneCodeCycle: common.UInt16, // #127
      ZeroCodeCycle: common.UInt16, // #139
      RedGain: common.Int32, // #151
      GreenGain: common.Int32, // #163
      BlueGain: common.Int32, // #175
      VRedGain: common.Int32, // #187
      GainMappingScale: common.Int32,
    }),
  ],
  'ChipMT100RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMT100RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.Chip_MT100.decompiled.cs:45
 */
export const ChipMT100RGBVExtendProperty: t.Type<
  ChipMT100RGBVExtendProperty,
  ChipMT100RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMT100RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMT100RGBVExtendProperty') }),
  ],
  'ChipMT100RGBVExtendProperty',
);
export interface ChipMT100RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RegValue: number[];
  VRedFirstReg3?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  IsAdvancedMode?: boolean;
  IsOpenChannelCheck?: boolean;
  T1H?: number;
  T0H?: number;
  OneCodeCycle?: number;
  ZeroCodeCycle?: number;
  RedGain?: number;
  GreenGain?: number;
  BlueGain?: number;
  VRedGain?: number;
  GainMappingScale?: number;
}
export interface ChipMT100RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegValue: number[];
  VRedFirstReg3?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  IsAdvancedMode?: boolean;
  IsOpenChannelCheck?: boolean;
  T1H?: number;
  T0H?: number;
  OneCodeCycle?: number;
  ZeroCodeCycle?: number;
  RedGain?: number;
  GreenGain?: number;
  BlueGain?: number;
  VRedGain?: number;
  GainMappingScale?: number;
}
export interface ChipMT100RGBVExtendProperty extends ChipMT100RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMT100RGBVExtendProperty';
}
export interface ChipMT100RGBVExtendPropertyEncoded extends ChipMT100RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMT100RGBVExtendProperty';
}
