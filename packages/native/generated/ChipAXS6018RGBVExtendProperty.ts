import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipAXS6018RGBVExtendPropertyBase: t.Type<
  ChipAXS6018RGBVExtendPropertyBase,
  ChipAXS6018RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      WeightValueConfig: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegData: common.buffer_8, // #2084
      SecondRegData: common.buffer_8, // #2086
      ThirdRegData: common.buffer_8, // #2088
      FourthRegData: common.buffer_6, // #2090
      FifthRegData: common.buffer_6, // #2092
      SixthRegData: common.buffer_6, // #2094
      FirstRegisterAddr: common.Int32, // #2100
      SecondRegisterAddr: common.Int32, // #2102
      ThirdRegisterAddr: common.Int32, // #2104
      FourthRegisterAddr: common.Int32, // #2106
      FifthRegisterAddr: common.Int32, // #2108
      SixthRegisterAddr: common.Int32, // #2110
      FirstDataLen: common.Int32, // #2112
      FirstStartIndex: common.Int32, // #2114
      SecondDataLen: common.Int32, // #2116
      SecondStartIndex: common.Int32, // #2118
      ThirdDataLen: common.Int32, // #2120
      ThirdDataStartIndex: common.Int32, // #2122
      FourthDataLen: common.Int32, // #2124
      FourthStartIndex: common.Int32, // #2126
      FifthDataLen: common.Int32, // #2128
      FifthStartIndex: common.Int32, // #2130
      SixthDataLen: common.Int32, // #2132
      SixthStartIndex: common.Int32, // #2134
      IsUseNewModule: common.Bool, // #2136
      FirstLineDark: common.UInt8, // #2138
      ChargingOften: common.UInt8, // #2150
      LineShadowTime: common.UInt8, // #2162
      ShadowChargingMode: common.UInt8, // #2174
      AdditionalField: common.UInt8, // #2186
      HighGrayGain: common.UInt8, // #2198
      MultilevelCurrent: common.Bool, // #2210
      BlackLine: common.UInt8, // #2222
      DischargeTime: common.UInt8, // #2234
      DischargeR: common.Bool, // #2246
      DischargeG: common.Bool, // #2258
      DischargeB: common.Bool, // #2270
      RextR: common.UInt8, // #2282
      RextG: common.UInt8, // #2294
      RextB: common.UInt8, // #2306
      TubeDischargeEnable: common.Bool, // #2318
      LineTubeDischargeEnable: common.Bool, // #2330
      Contrast: common.UInt8, // #2342
      GammaGloablBright: common.UInt8, // #2354
      GammaRBright: common.UInt8, // #2366
      GammaGBright: common.UInt8, // #2378
      GammaBBright: common.UInt8, // #2390
      LineCP: common.UInt8, // #2402
      CtrlEndPoint: common.UInt8,
    }),
  ],
  'ChipAXS6018RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipAXS6018RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipAXS6018.decompiled.cs:2075
 */
export const ChipAXS6018RGBVExtendProperty: t.Type<
  ChipAXS6018RGBVExtendProperty,
  ChipAXS6018RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipAXS6018RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipAXS6018RGBVExtendProperty') }),
  ],
  'ChipAXS6018RGBVExtendProperty',
);
export interface ChipAXS6018RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  FirstRegData?: Uint8Array;
  SecondRegData?: Uint8Array;
  ThirdRegData?: Uint8Array;
  FourthRegData?: Uint8Array;
  FifthRegData?: Uint8Array;
  SixthRegData?: Uint8Array;
  FirstRegisterAddr?: number;
  SecondRegisterAddr?: number;
  ThirdRegisterAddr?: number;
  FourthRegisterAddr?: number;
  FifthRegisterAddr?: number;
  SixthRegisterAddr?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FifthDataLen?: number;
  FifthStartIndex?: number;
  SixthDataLen?: number;
  SixthStartIndex?: number;
  IsUseNewModule?: boolean;
  FirstLineDark?: number;
  ChargingOften?: number;
  LineShadowTime?: number;
  ShadowChargingMode?: number;
  AdditionalField?: number;
  HighGrayGain?: number;
  MultilevelCurrent?: boolean;
  BlackLine?: number;
  DischargeTime?: number;
  DischargeR?: boolean;
  DischargeG?: boolean;
  DischargeB?: boolean;
  RextR?: number;
  RextG?: number;
  RextB?: number;
  TubeDischargeEnable?: boolean;
  LineTubeDischargeEnable?: boolean;
  Contrast?: number;
  GammaGloablBright?: number;
  GammaRBright?: number;
  GammaGBright?: number;
  GammaBBright?: number;
  LineCP?: number;
  CtrlEndPoint?: number;
  WeightValueConfig: number[];
}
export interface ChipAXS6018RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  FirstRegData?: string;
  SecondRegData?: string;
  ThirdRegData?: string;
  FourthRegData?: string;
  FifthRegData?: string;
  SixthRegData?: string;
  FirstRegisterAddr?: number;
  SecondRegisterAddr?: number;
  ThirdRegisterAddr?: number;
  FourthRegisterAddr?: number;
  FifthRegisterAddr?: number;
  SixthRegisterAddr?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FifthDataLen?: number;
  FifthStartIndex?: number;
  SixthDataLen?: number;
  SixthStartIndex?: number;
  IsUseNewModule?: boolean;
  FirstLineDark?: number;
  ChargingOften?: number;
  LineShadowTime?: number;
  ShadowChargingMode?: number;
  AdditionalField?: number;
  HighGrayGain?: number;
  MultilevelCurrent?: boolean;
  BlackLine?: number;
  DischargeTime?: number;
  DischargeR?: boolean;
  DischargeG?: boolean;
  DischargeB?: boolean;
  RextR?: number;
  RextG?: number;
  RextB?: number;
  TubeDischargeEnable?: boolean;
  LineTubeDischargeEnable?: boolean;
  Contrast?: number;
  GammaGloablBright?: number;
  GammaRBright?: number;
  GammaGBright?: number;
  GammaBBright?: number;
  LineCP?: number;
  CtrlEndPoint?: number;
  WeightValueConfig: number[];
}
export interface ChipAXS6018RGBVExtendProperty extends ChipAXS6018RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipAXS6018RGBVExtendProperty';
}
export interface ChipAXS6018RGBVExtendPropertyEncoded extends ChipAXS6018RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipAXS6018RGBVExtendProperty';
}
