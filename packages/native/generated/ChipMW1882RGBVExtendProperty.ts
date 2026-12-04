import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMW1882RGBVExtendPropertyBase: t.Type<
  ChipMW1882RGBVExtendPropertyBase,
  ChipMW1882RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_8, // #48
      RegistorDataLen: common.Int32_8, // #50
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'), // #141
      GroupLength: common.UInt16_16,
    }),
    t.partial({
      RedFirstReg1: common.UInt16, // #77
      GreenFirstReg1: common.UInt16, // #79
      BlueFirstReg1: common.UInt16, // #81
      VRedFirstReg1: common.UInt16, // #83
      RedFirstReg2: common.UInt16, // #85
      GreenFirstReg2: common.UInt16, // #87
      BlueFirstReg2: common.UInt16, // #89
      VRedFirstReg2: common.UInt16, // #91
      RedFirstReg3: common.UInt16, // #93
      GreenFirstReg3: common.UInt16, // #95
      BlueFirstReg3: common.UInt16, // #97
      VRedFirstReg3: common.UInt16, // #99
      RedFirstReg4: common.UInt16, // #101
      GreenFirstReg4: common.UInt16, // #103
      BlueFirstReg4: common.UInt16, // #105
      VRedFirstReg4: common.UInt16, // #107
      RCurrentGain: common.UInt16, // #109
      GCurrentGain: common.UInt16, // #111
      BCurrentGain: common.UInt16, // #113
      VCurrentGain: common.UInt16, // #115
      IsUseNewModule: common.Bool, // #117
      FirstDataLen: common.Int32, // #119
      FirstStartIndex: common.Int32, // #121
      FirstRegisterAddr: common.Int32, // #123
      SecondDataLen: common.Int32, // #125
      SecondStartIndex: common.Int32, // #127
      SecondRegisterAddr: common.Int32, // #129
      ThirdDataLen: common.Int32, // #131
      ThirdDataStartIndex: common.Int32, // #133
      ThirdRegisterAddr: common.Int32, // #135
      FourthDataLen: common.Int32, // #137
      FourthStartIndex: common.Int32, // #139
      FourthRegisterAddr: common.Int32, // #215
      One: common.UInt16, // #231
      Two: common.UInt16, // #243
      Three: common.UInt16, // #255
      Four: common.UInt16, // #267
      Five: common.UInt16, // #279
      Six: common.UInt16, // #291
      Seven: common.UInt16, // #303
      Eight: common.UInt16, // #315
      OpenGain: common.Bool, // #327
      OpenGainConfig: common.Bool, // #339
      RedGainReg: common.UInt16, // #351
      GreenGainReg: common.UInt16, // #364
      BlueGainReg: common.UInt16, // #377
      RStartBit: common.UInt16, // #390
      REndBit: common.UInt16, // #403
      GStartBit: common.UInt16, // #416
      GEndBit: common.UInt16, // #429
      BStartBit: common.UInt16, // #442
      BEndBit: common.UInt16, // #455
      RZ_T1L: common.UInt16, // #468
      RZ_T0L: common.UInt16, // #480
      RZ_T: common.UInt16, // #492
      Open_BTL: common.Bool, // #504
      WisdomStandByMode: common.Bool, // #516
      BreakpointTestMode: common.Bool, // #528
      SpecialDataLen: common.Int32, // #540
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipMW1882RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMW1882RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMW1882.decompiled.cs:47
 */
export const ChipMW1882RGBVExtendProperty: t.Type<
  ChipMW1882RGBVExtendProperty,
  ChipMW1882RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMW1882RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMW1882RGBVExtendProperty') }),
  ],
  'ChipMW1882RGBVExtendProperty',
);
export interface ChipMW1882RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegistorDataLen: number;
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
  VRedFirstReg4?: number;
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
  GroupLength: number;
  One?: number;
  Two?: number;
  Three?: number;
  Four?: number;
  Five?: number;
  Six?: number;
  Seven?: number;
  Eight?: number;
  OpenGain?: boolean;
  OpenGainConfig?: boolean;
  RedGainReg?: number;
  GreenGainReg?: number;
  BlueGainReg?: number;
  RStartBit?: number;
  REndBit?: number;
  GStartBit?: number;
  GEndBit?: number;
  BStartBit?: number;
  BEndBit?: number;
  RZ_T1L?: number;
  RZ_T0L?: number;
  RZ_T?: number;
  Open_BTL?: boolean;
  WisdomStandByMode?: boolean;
  BreakpointTestMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipMW1882RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RegistorDataLen: number;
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
  VRedFirstReg4?: number;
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
  GroupLength: number;
  One?: number;
  Two?: number;
  Three?: number;
  Four?: number;
  Five?: number;
  Six?: number;
  Seven?: number;
  Eight?: number;
  OpenGain?: boolean;
  OpenGainConfig?: boolean;
  RedGainReg?: number;
  GreenGainReg?: number;
  BlueGainReg?: number;
  RStartBit?: number;
  REndBit?: number;
  GStartBit?: number;
  GEndBit?: number;
  BStartBit?: number;
  BEndBit?: number;
  RZ_T1L?: number;
  RZ_T0L?: number;
  RZ_T?: number;
  Open_BTL?: boolean;
  WisdomStandByMode?: boolean;
  BreakpointTestMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipMW1882RGBVExtendProperty extends ChipMW1882RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMW1882RGBVExtendProperty';
}
export interface ChipMW1882RGBVExtendPropertyEncoded extends ChipMW1882RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMW1882RGBVExtendProperty';
}
