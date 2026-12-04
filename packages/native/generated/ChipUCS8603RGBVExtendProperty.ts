import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipUCS8603RGBVExtendPropertyBase: t.Type<
  ChipUCS8603RGBVExtendPropertyBase,
  ChipUCS8603RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsOpenChannelCheck: common.Bool_false,
    }),
    t.partial({
      RedFirstReg1: common.UInt16, // #59
      GreenFirstReg1: common.UInt16, // #61
      BlueFirstReg1: common.UInt16, // #63
      VRedFirstReg1: common.UInt16, // #65
      RedFirstReg2: common.UInt16, // #67
      GreenFirstReg2: common.UInt16, // #69
      BlueFirstReg2: common.UInt16, // #71
      VRedFirstReg2: common.UInt16, // #73
      RedFirstReg3: common.UInt16, // #75
      GreenFirstReg3: common.UInt16, // #77
      BlueFirstReg3: common.UInt16, // #79
      VRedFirstReg3: common.UInt16, // #81
      IsUseNewModule: common.Bool, // #83
      ChipLibVersion: common.UInt8, // #85
      FirstDataLen: common.Int32, // #87
      FirstStartIndex: common.Int32, // #89
      FirstRegisterAddr: common.Int32, // #91
      SecondDataLen: common.Int32, // #93
      SecondStartIndex: common.Int32, // #95
      SecondRegisterAddr: common.Int32, // #97
      ThirdDataLen: common.Int32, // #99
      ThirdDataStartIndex: common.Int32, // #101
      ThirdRegisterAddr: common.Int32, // #103
      IsAdvancedMode: common.Bool, // #105
      GrayDepth: common.UInt16, // #117
      WorkingMode: common.UInt16, // #147
      UCS8603_T1L: common.UInt16, // #159
      UCS8603_T0L: common.UInt16, // #171
      UCS8603_T: common.UInt16,
    }),
  ],
  'ChipUCS8603RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipUCS8603RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipUCS8603.decompiled.cs:48
 */
export const ChipUCS8603RGBVExtendProperty: t.Type<
  ChipUCS8603RGBVExtendProperty,
  ChipUCS8603RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipUCS8603RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipUCS8603RGBVExtendProperty') }),
  ],
  'ChipUCS8603RGBVExtendProperty',
);
export interface ChipUCS8603RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedFirstReg1?: number;
  GreenFirstReg1?: number;
  BlueFirstReg1?: number;
  VRedFirstReg1?: number;
  RedFirstReg2?: number;
  GreenFirstReg2?: number;
  BlueFirstReg2?: number;
  VRedFirstReg2?: number;
  RedFirstReg3?: number;
  GreenFirstReg3?: number;
  BlueFirstReg3?: number;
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
  GrayDepth?: number;
  WorkingMode?: number;
  IsOpenChannelCheck: boolean;
  UCS8603_T1L?: number;
  UCS8603_T0L?: number;
  UCS8603_T?: number;
}
export interface ChipUCS8603RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedFirstReg1?: number;
  GreenFirstReg1?: number;
  BlueFirstReg1?: number;
  VRedFirstReg1?: number;
  RedFirstReg2?: number;
  GreenFirstReg2?: number;
  BlueFirstReg2?: number;
  VRedFirstReg2?: number;
  RedFirstReg3?: number;
  GreenFirstReg3?: number;
  BlueFirstReg3?: number;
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
  GrayDepth?: number;
  WorkingMode?: number;
  IsOpenChannelCheck: boolean;
  UCS8603_T1L?: number;
  UCS8603_T0L?: number;
  UCS8603_T?: number;
}
export interface ChipUCS8603RGBVExtendProperty extends ChipUCS8603RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipUCS8603RGBVExtendProperty';
}
export interface ChipUCS8603RGBVExtendPropertyEncoded extends ChipUCS8603RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipUCS8603RGBVExtendProperty';
}
