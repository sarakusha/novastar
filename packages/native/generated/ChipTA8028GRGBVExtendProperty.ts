import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTA8028GRGBVExtendPropertyBase: t.Type<
  ChipTA8028GRGBVExtendPropertyBase,
  ChipTA8028GRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_8, // #53
      RegisterDataLen: common.Int32_8, // #55
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      RedFirstReg1: common.UInt16, // #63
      GreenFirstReg1: common.UInt16, // #65
      BlueFirstReg1: common.UInt16, // #67
      VRedFirstReg1: common.UInt16, // #69
      RedFirstReg2: common.UInt16, // #71
      GreenFirstReg2: common.UInt16, // #73
      BlueFirstReg2: common.UInt16, // #75
      VRedFirstReg2: common.UInt16, // #77
      RedFirstReg3: common.UInt16, // #79
      GreenFirstReg3: common.UInt16, // #81
      BlueFirstReg3: common.UInt16, // #83
      VRedFirstReg3: common.UInt16, // #85
      RedFirstReg4: common.UInt16, // #87
      GreenFirstReg4: common.UInt16, // #89
      BlueFirstReg4: common.UInt16, // #91
      RCurrentGain: common.UInt16, // #93
      GCurrentGain: common.UInt16, // #95
      BCurrentGain: common.UInt16, // #97
      VCurrentGain: common.UInt16, // #99
      IsUseNewModule: common.Bool, // #101
      FirstDataLen: common.Int32, // #103
      FirstStartIndex: common.Int32, // #105
      FirstRegisterAddr: common.Int32, // #107
      SecondDataLen: common.Int32, // #109
      SecondStartIndex: common.Int32, // #111
      SecondRegisterAddr: common.Int32, // #113
      ThirdDataLen: common.Int32, // #115
      ThirdDataStartIndex: common.Int32, // #117
      ThirdRegisterAddr: common.Int32, // #119
      FourthDataLen: common.Int32, // #121
      FourthStartIndex: common.Int32, // #123
      FourthRegisterAddr: common.Int32, // #125
      GroupLength: common.UInt16, // #202
      Tall2: common.UInt16, // #214
      Tall1: common.UInt16, // #227
      One: common.UInt16, // #240
      Two: common.UInt16, // #253
      Three: common.UInt16, // #266
      Four: common.UInt16, // #279
      Five: common.UInt16, // #292
      Six: common.UInt16, // #305
      Seven: common.UInt16, // #318
      Eight: common.UInt16, // #331
      OpenGain: common.Bool, // #344
      OpenGainConfig: common.Bool, // #356
      RedGainReg: common.UInt16, // #368
      GreenGainReg: common.UInt16, // #381
      BlueGainReg: common.UInt16, // #394
      RStartBit: common.UInt16, // #407
      REndBit: common.UInt16, // #420
      GStartBit: common.UInt16, // #433
      GEndBit: common.UInt16, // #446
      BStartBit: common.UInt16, // #459
      BEndBit: common.UInt16, // #472
      RZ_T1H: common.UInt16, // #485
      RZ_T0L: common.UInt16, // #497
      RZ_T: common.UInt16, // #509
      Open_BTL: common.Bool, // #521
      SignalOutputEnable: common.Bool, // #533
      SignalOutputDirection: common.UInt16, // #546
      SignalOutputEnableBit: common.UInt16, // #559
      SignalOutputDirectionBit: common.UInt16, // #572
      SpecialDataLen: common.Int32, // #585
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipTA8028GRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipTA8028GRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTA8028G.decompiled.cs:50
 */
export const ChipTA8028GRGBVExtendProperty: t.Type<
  ChipTA8028GRGBVExtendProperty,
  ChipTA8028GRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTA8028GRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTA8028GRGBVExtendProperty') }),
  ],
  'ChipTA8028GRGBVExtendProperty',
);
export interface ChipTA8028GRGBVExtendPropertyBase extends ChipBaseExtendPropey {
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
  GroupLength?: number;
  Tall2?: number;
  Tall1?: number;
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
  RZ_T1H?: number;
  RZ_T0L?: number;
  RZ_T?: number;
  Open_BTL?: boolean;
  SignalOutputEnable?: boolean;
  SignalOutputDirection?: number;
  SignalOutputEnableBit?: number;
  SignalOutputDirectionBit?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipTA8028GRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
  GroupLength?: number;
  Tall2?: number;
  Tall1?: number;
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
  RZ_T1H?: number;
  RZ_T0L?: number;
  RZ_T?: number;
  Open_BTL?: boolean;
  SignalOutputEnable?: boolean;
  SignalOutputDirection?: number;
  SignalOutputEnableBit?: number;
  SignalOutputDirectionBit?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipTA8028GRGBVExtendProperty extends ChipTA8028GRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipTA8028GRGBVExtendProperty';
}
export interface ChipTA8028GRGBVExtendPropertyEncoded extends ChipTA8028GRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTA8028GRGBVExtendProperty';
}
