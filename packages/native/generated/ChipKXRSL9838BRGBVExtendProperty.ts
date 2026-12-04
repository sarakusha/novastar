import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipKXRSL9838BRGBVExtendPropertyBase: t.Type<
  ChipKXRSL9838BRGBVExtendPropertyBase,
  ChipKXRSL9838BRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      DefaultGroupLength: common.withDefault(common.Int32, 19), // #53
      GainTotalSteps: common.Int32_32, // #55
      DefaultGainStep: common.Int32_8, // #57
      RedGainStartBit: common.Int32_14, // #59
      RedGainEndBit: common.Int32_18, // #61
      GreenGainStartBit: common.withDefault(common.Int32, 9), // #63
      GreenGainEndBit: common.Int32_13, // #65
      BlueGainStartBit: common.Int32_4, // #67
      BlueGainEndBit: common.Int32_8, // #69
      SignalOutputDirectionStartBit: common.Int32_0, // #71
      SignalOutputDirectionEndBit: common.Int32_3, // #73
      SignalOutputDirectionRegisterDL: common.withDefault(common.UInt16, 5), // #75
      SignalOutputDirectionRegisterDR: common.withDefault(common.UInt16, 2), // #77
      REG_LENGTH: common.Int32_2, // #79
      RegisterDataLen: common.Int32_8, // #81
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      RedFirstReg1: common.UInt16, // #89
      GreenFirstReg1: common.UInt16, // #91
      BlueFirstReg1: common.UInt16, // #93
      VRedFirstReg1: common.UInt16, // #95
      RedFirstReg2: common.UInt16, // #97
      GreenFirstReg2: common.UInt16, // #99
      BlueFirstReg2: common.UInt16, // #101
      VRedFirstReg2: common.UInt16, // #103
      RedFirstReg3: common.UInt16, // #105
      GreenFirstReg3: common.UInt16, // #107
      BlueFirstReg3: common.UInt16, // #109
      VRedFirstReg3: common.UInt16, // #111
      RedFirstReg4: common.UInt16, // #113
      GreenFirstReg4: common.UInt16, // #115
      BlueFirstReg4: common.UInt16, // #117
      RCurrentGain: common.UInt16, // #119
      GCurrentGain: common.UInt16, // #121
      BCurrentGain: common.UInt16, // #123
      VCurrentGain: common.UInt16, // #125
      IsUseNewModule: common.Bool, // #127
      FirstDataLen: common.Int32, // #129
      FirstStartIndex: common.Int32, // #131
      FirstRegisterAddr: common.Int32, // #133
      SecondDataLen: common.Int32, // #135
      SecondStartIndex: common.Int32, // #137
      SecondRegisterAddr: common.Int32, // #139
      ThirdDataLen: common.Int32, // #141
      ThirdDataStartIndex: common.Int32, // #143
      ThirdRegisterAddr: common.Int32, // #145
      FourthDataLen: common.Int32, // #147
      FourthStartIndex: common.Int32, // #149
      FourthRegisterAddr: common.Int32, // #151
      RZ_T1H: common.UInt16, // #228
      RZ_T0L: common.UInt16, // #240
      RZ_T: common.UInt16, // #252
      Open_BTL: common.Bool, // #264
      OpenGainConfig: common.Bool, // #276
      SignalOutputDirection: common.UInt16, // #288
      SpecialDataLen: common.Int32, // #302
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipKXRSL9838BRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipKXRSL9838BRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipKXRSL9838B.decompiled.cs:50
 */
export const ChipKXRSL9838BRGBVExtendProperty: t.Type<
  ChipKXRSL9838BRGBVExtendProperty,
  ChipKXRSL9838BRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipKXRSL9838BRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipKXRSL9838BRGBVExtendProperty') }),
  ],
  'ChipKXRSL9838BRGBVExtendProperty',
);
export interface ChipKXRSL9838BRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  DefaultGroupLength: number;
  GainTotalSteps: number;
  DefaultGainStep: number;
  RedGainStartBit: number;
  RedGainEndBit: number;
  GreenGainStartBit: number;
  GreenGainEndBit: number;
  BlueGainStartBit: number;
  BlueGainEndBit: number;
  SignalOutputDirectionStartBit: number;
  SignalOutputDirectionEndBit: number;
  SignalOutputDirectionRegisterDL: number;
  SignalOutputDirectionRegisterDR: number;
  REG_LENGTH: number;
  RegisterDataLen: number;
  RegisterArray: number[];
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
  RedFirstReg4?: number;
  GreenFirstReg4?: number;
  BlueFirstReg4?: number;
  RCurrentGain?: number;
  GCurrentGain?: number;
  BCurrentGain?: number;
  VCurrentGain?: number;
  IsUseNewModule?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  RZ_T1H?: number;
  RZ_T0L?: number;
  RZ_T?: number;
  Open_BTL?: boolean;
  OpenGainConfig?: boolean;
  SignalOutputDirection?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipKXRSL9838BRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  DefaultGroupLength: number;
  GainTotalSteps: number;
  DefaultGainStep: number;
  RedGainStartBit: number;
  RedGainEndBit: number;
  GreenGainStartBit: number;
  GreenGainEndBit: number;
  BlueGainStartBit: number;
  BlueGainEndBit: number;
  SignalOutputDirectionStartBit: number;
  SignalOutputDirectionEndBit: number;
  SignalOutputDirectionRegisterDL: number;
  SignalOutputDirectionRegisterDR: number;
  REG_LENGTH: number;
  RegisterDataLen: number;
  RegisterArray: number[];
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
  RedFirstReg4?: number;
  GreenFirstReg4?: number;
  BlueFirstReg4?: number;
  RCurrentGain?: number;
  GCurrentGain?: number;
  BCurrentGain?: number;
  VCurrentGain?: number;
  IsUseNewModule?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  RZ_T1H?: number;
  RZ_T0L?: number;
  RZ_T?: number;
  Open_BTL?: boolean;
  OpenGainConfig?: boolean;
  SignalOutputDirection?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipKXRSL9838BRGBVExtendProperty extends ChipKXRSL9838BRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipKXRSL9838BRGBVExtendProperty';
}
export interface ChipKXRSL9838BRGBVExtendPropertyEncoded extends ChipKXRSL9838BRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipKXRSL9838BRGBVExtendProperty';
}
