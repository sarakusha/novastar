import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipQS2633RGBVExtendPropertyBase: t.Type<
  ChipQS2633RGBVExtendPropertyBase,
  ChipQS2633RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegAA: common.withDefault(common.UInt32, 128), // #51
      T1: common.withDefault(common.UInt16, 69), // #53
      T0: common.withDefault(common.UInt16, 31), // #57
      DataGroupNumber: common.UInt8_64, // #59
      Duration: common.UInt16_125, // #185
      SerieConnICNumPerGroupPowerSupply: common.UInt8_10, // #230
      BaudRate: common.UInt16_125,
    }),
    t.partial({
      LampNumPerData: common.UInt16, // #61
      IsUseNewModule: common.Bool, // #63
      En_Reg_Dis: common.Bool, // #65
      Reg_Delay_Pipes: common.UInt8, // #77
      Alarm_HTemp: common.UInt8, // #89
      TimeOut_Dis: common.Bool, // #101
      Soft_RST: common.Bool, // #113
      RSV: common.UInt8, // #125
      WorkMode: common.UInt8, // #137
      CurrentGrade: common.UInt8, // #149
      OpenDetectOff: common.Bool, // #161
      Shunt_Det_Off: common.Bool, // #173
      RSV1: common.UInt8, // #197
      SecondDataLen: common.Int32, // #220
      SecondStartIndex: common.Int32, // #222
      SecondRegisterAddr: common.Int32, // #224
      ThirdDataLen: common.Int32, // #226
      ThirdDataStartIndex: common.Int32, // #228
      ThirdRegisterAddr: common.Int32,
    }),
  ],
  'ChipQS2633RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipQS2633RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipQS2633.decompiled.cs:48
 */
export const ChipQS2633RGBVExtendProperty: t.Type<
  ChipQS2633RGBVExtendProperty,
  ChipQS2633RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipQS2633RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipQS2633RGBVExtendProperty') }),
  ],
  'ChipQS2633RGBVExtendProperty',
);
export interface ChipQS2633RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RegAA: number;
  T1: number;
  T0: number;
  LampNumPerData?: number;
  DataGroupNumber: number;
  Duration: number;
  IsUseNewModule?: boolean;
  En_Reg_Dis?: boolean;
  Reg_Delay_Pipes?: number;
  Alarm_HTemp?: number;
  TimeOut_Dis?: boolean;
  Soft_RST?: boolean;
  RSV?: number;
  WorkMode?: number;
  CurrentGrade?: number;
  OpenDetectOff?: boolean;
  Shunt_Det_Off?: boolean;
  RSV1?: number;
  SerieConnICNumPerGroupPowerSupply: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  BaudRate: number;
}
export interface ChipQS2633RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegAA: number;
  T1: number;
  T0: number;
  LampNumPerData?: number;
  DataGroupNumber: number;
  Duration: number;
  IsUseNewModule?: boolean;
  En_Reg_Dis?: boolean;
  Reg_Delay_Pipes?: number;
  Alarm_HTemp?: number;
  TimeOut_Dis?: boolean;
  Soft_RST?: boolean;
  RSV?: number;
  WorkMode?: number;
  CurrentGrade?: number;
  OpenDetectOff?: boolean;
  Shunt_Det_Off?: boolean;
  RSV1?: number;
  SerieConnICNumPerGroupPowerSupply: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  BaudRate: number;
}
export interface ChipQS2633RGBVExtendProperty extends ChipQS2633RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipQS2633RGBVExtendProperty';
}
export interface ChipQS2633RGBVExtendPropertyEncoded extends ChipQS2633RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipQS2633RGBVExtendProperty';
}
