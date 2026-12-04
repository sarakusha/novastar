import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipRZRGBVExtendPropertyBase: t.Type<
  ChipRZRGBVExtendPropertyBase,
  ChipRZRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsOpenChannelCheck: common.Bool_false,
    }),
    t.partial({
      RedFirstReg1: common.UInt16, // #840
      GreenFirstReg1: common.UInt16, // #842
      BlueFirstReg1: common.UInt16, // #844
      VRedFirstReg1: common.UInt16, // #846
      RedFirstReg2: common.UInt16, // #848
      GreenFirstReg2: common.UInt16, // #850
      BlueFirstReg2: common.UInt16, // #852
      VRedFirstReg2: common.UInt16, // #854
      RedFirstReg3: common.UInt16, // #856
      GreenFirstReg3: common.UInt16, // #858
      BlueFirstReg3: common.UInt16, // #860
      VRedFirstReg3: common.UInt16, // #864
      IsUseNewModule: common.Bool, // #876
      FirstDataLen: common.Int32, // #878
      FirstStartIndex: common.Int32, // #880
      FirstRegisterAddr: common.Int32, // #882
      SecondDataLen: common.Int32, // #884
      SecondStartIndex: common.Int32, // #886
      SecondRegisterAddr: common.Int32, // #888
      ThirdDataLen: common.Int32, // #890
      ThirdDataStartIndex: common.Int32, // #892
      ThirdRegisterAddr: common.Int32, // #894
      IsAdvancedMode: common.Bool, // #896
      RedGian: common.UInt16, // #908
      GreenGian: common.UInt16, // #921
      BlueGian: common.UInt16, // #934
      BitLevel: common.UInt16, // #947
      OpenGain: common.Bool, // #960
      RZ_T1L: common.UInt16, // #972
      RZ_T0L: common.UInt16, // #984
      RZ_T: common.UInt16,
    }),
  ],
  'ChipRZRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipRZRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipRZ.decompiled.cs:833
 */
export const ChipRZRGBVExtendProperty: t.Type<
  ChipRZRGBVExtendProperty,
  ChipRZRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipRZRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipRZRGBVExtendProperty') }),
  ],
  'ChipRZRGBVExtendProperty',
);
export interface ChipRZRGBVExtendPropertyBase extends ChipBaseExtendPropey {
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
  IsOpenChannelCheck: boolean;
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
  IsAdvancedMode?: boolean;
  RedGian?: number;
  GreenGian?: number;
  BlueGian?: number;
  BitLevel?: number;
  OpenGain?: boolean;
  RZ_T1L?: number;
  RZ_T0L?: number;
  RZ_T?: number;
}
export interface ChipRZRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
  IsOpenChannelCheck: boolean;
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
  IsAdvancedMode?: boolean;
  RedGian?: number;
  GreenGian?: number;
  BlueGian?: number;
  BitLevel?: number;
  OpenGain?: boolean;
  RZ_T1L?: number;
  RZ_T0L?: number;
  RZ_T?: number;
}
export interface ChipRZRGBVExtendProperty extends ChipRZRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipRZRGBVExtendProperty';
}
export interface ChipRZRGBVExtendPropertyEncoded extends ChipRZRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipRZRGBVExtendProperty';
}
