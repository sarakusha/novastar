import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHB200BRGBVExtendPropertyBase: t.Type<
  ChipHB200BRGBVExtendPropertyBase,
  ChipHB200BRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedFirstReg1: common.UInt16, // #820
      GreenFirstReg1: common.UInt16, // #822
      BlueFirstReg1: common.UInt16, // #824
      VRedFirstReg1: common.UInt16, // #826
      RedFirstReg2: common.UInt16, // #828
      GreenFirstReg2: common.UInt16, // #830
      BlueFirstReg2: common.UInt16, // #832
      VRedFirstReg2: common.UInt16, // #834
      RedFirstReg3: common.UInt16, // #836
      GreenFirstReg3: common.UInt16, // #838
      BlueFirstReg3: common.UInt16, // #840
      VRedFirstReg3: common.UInt16, // #842
      RedFirstReg4: common.UInt16, // #844
      GreenFirstReg4: common.UInt16, // #846
      BlueFirstReg4: common.UInt16, // #848
      VRedFirstReg4: common.UInt16, // #850
      IsUseNewModule: common.Bool, // #852
      ChipLibVersion: common.UInt8, // #854
      FirstDataLen: common.Int32, // #856
      FirstStartIndex: common.Int32, // #858
      FirstRegisterAddr: common.Int32, // #860
      SecondDataLen: common.Int32, // #862
      SecondStartIndex: common.Int32, // #864
      SecondRegisterAddr: common.Int32, // #866
      ThirdDataLen: common.Int32, // #868
      ThirdDataStartIndex: common.Int32, // #870
      ThirdRegisterAddr: common.Int32, // #872
      FourthDataLen: common.Int32, // #874
      FourthStartIndex: common.Int32, // #876
      FourthRegisterAddr: common.Int32, // #878
      RedGian: common.UInt16, // #880
      GreenGian: common.UInt16, // #893
      BlueGian: common.UInt16, // #906
      HB200B_T1H: common.UInt16, // #919
      HB200B_T0H: common.UInt16, // #931
      HB200B_T: common.UInt16, // #943
      ChannelOpenDetectionEn: common.Bool, // #955
      ChannelOpenDetection: common.UInt8, // #979
      WorkingMode: common.UInt8, // #991
      AntiInterferenceEn: common.Bool, // #1003
    }),
  ],
  'ChipHB200BRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipHB200BRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHB200B.decompiled.cs:815
 */
export const ChipHB200BRGBVExtendProperty: t.Type<
  ChipHB200BRGBVExtendProperty,
  ChipHB200BRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHB200BRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHB200BRGBVExtendProperty') }),
  ],
  'ChipHB200BRGBVExtendProperty',
);
export interface ChipHB200BRGBVExtendPropertyBase extends ChipBaseExtendPropey {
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
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  RedGian?: number;
  GreenGian?: number;
  BlueGian?: number;
  HB200B_T1H?: number;
  HB200B_T0H?: number;
  HB200B_T?: number;
  ChannelOpenDetectionEn?: boolean;
  ChannelOpenDetection?: number;
  WorkingMode?: number;
  AntiInterferenceEn?: boolean;
}
export interface ChipHB200BRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  RedGian?: number;
  GreenGian?: number;
  BlueGian?: number;
  HB200B_T1H?: number;
  HB200B_T0H?: number;
  HB200B_T?: number;
  ChannelOpenDetectionEn?: boolean;
  ChannelOpenDetection?: number;
  WorkingMode?: number;
  AntiInterferenceEn?: boolean;
}
export interface ChipHB200BRGBVExtendProperty extends ChipHB200BRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipHB200BRGBVExtendProperty';
}
export interface ChipHB200BRGBVExtendPropertyEncoded extends ChipHB200BRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHB200BRGBVExtendProperty';
}
