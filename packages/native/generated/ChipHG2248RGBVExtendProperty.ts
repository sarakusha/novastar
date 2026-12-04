import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHG2248RGBVExtendPropertyBase: t.Type<
  ChipHG2248RGBVExtendPropertyBase,
  ChipHG2248RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_8, // #51
      RegistorDataLen: common.Int32_8, // #53
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      RedFirstReg1: common.UInt16, // #61
      GreenFirstReg1: common.UInt16, // #63
      BlueFirstReg1: common.UInt16, // #65
      VRedFirstReg1: common.UInt16, // #67
      RedFirstReg2: common.UInt16, // #69
      GreenFirstReg2: common.UInt16, // #71
      BlueFirstReg2: common.UInt16, // #73
      VRedFirstReg2: common.UInt16, // #75
      RedFirstReg3: common.UInt16, // #77
      GreenFirstReg3: common.UInt16, // #79
      BlueFirstReg3: common.UInt16, // #81
      VRedFirstReg3: common.UInt16, // #83
      RedFirstReg4: common.UInt16, // #85
      GreenFirstReg4: common.UInt16, // #87
      BlueFirstReg4: common.UInt16, // #89
      VRedFirstReg4: common.UInt16, // #91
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
      GroupLength: common.UInt16, // #199
      Tall2: common.UInt16, // #211
      Tall1: common.UInt16, // #224
      One: common.UInt16, // #237
      Two: common.UInt16, // #250
      Three: common.UInt16, // #263
      Four: common.UInt16, // #276
      Five: common.UInt16, // #289
      Six: common.UInt16, // #302
      Seven: common.UInt16, // #315
      Eight: common.UInt16, // #328
      OpenGain: common.Bool, // #341
      OpenGainConfig: common.Bool, // #353
      RedGainReg: common.UInt16, // #365
      GreenGainReg: common.UInt16, // #378
      BlueGainReg: common.UInt16, // #391
      RStartBit: common.UInt16, // #404
      REndBit: common.UInt16, // #417
      GStartBit: common.UInt16, // #430
      GEndBit: common.UInt16, // #443
      BStartBit: common.UInt16, // #456
      BEndBit: common.UInt16, // #469
      RZ_T1H: common.UInt16, // #482
      RZ_T0L: common.UInt16, // #494
      RZ_T: common.UInt16, // #506
      Open_BTL: common.Bool, // #518
      SpecialDataLen: common.Int32, // #530
      SpecialRegisterAddr: common.UInt32, // #532
      RZ_T1L: common.UInt16,
    }),
  ],
  'ChipHG2248RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipHG2248RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHG2248.decompiled.cs:50
 */
export const ChipHG2248RGBVExtendProperty: t.Type<
  ChipHG2248RGBVExtendProperty,
  ChipHG2248RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHG2248RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHG2248RGBVExtendProperty') }),
  ],
  'ChipHG2248RGBVExtendProperty',
);
export interface ChipHG2248RGBVExtendPropertyBase extends ChipBaseExtendPropey {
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
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  RZ_T1L?: number;
}
export interface ChipHG2248RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  RZ_T1L?: number;
}
export interface ChipHG2248RGBVExtendProperty extends ChipHG2248RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipHG2248RGBVExtendProperty';
}
export interface ChipHG2248RGBVExtendPropertyEncoded extends ChipHG2248RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHG2248RGBVExtendProperty';
}
