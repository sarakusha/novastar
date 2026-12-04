import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipXM10486GRGBVExtendPropertyBase: t.Type<
  ChipXM10486GRGBVExtendPropertyBase,
  ChipXM10486GRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt64, 'ulong'), // #3539
      IsAdvancedMode: common.Bool_true,
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3128
      FrameRate: common.Numeric, // #3130
      SpecialDataLen: common.Int32, // #3132
      SpecialRegisterAddr: common.UInt32, // #3134
      RRemovePointDectLevel: common.UInt8, // #3331
      RTheFirstDarkCompensation: common.UInt16, // #3369
      GTheFirstDarkCompensation: common.UInt16, // #3382
      BTheFirstDarkCompensation: common.UInt16, // #3395
      RefreshRate: common.UInt16, // #3461
      GclkFreqInteger: common.UInt16, // #3474
      GclkFreqDecimal: common.UInt16, // #3487
      GclkNumber: common.UInt16, // #3500
      GrayValue: common.UInt16, // #3678
      ConfigRegisterNum: common.Int32,
    }),
  ],
  'ChipXM10486GRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipXM10486GRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipXM10486G.decompiled.cs:3121
 */
export const ChipXM10486GRGBVExtendProperty: t.Type<
  ChipXM10486GRGBVExtendProperty,
  ChipXM10486GRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipXM10486GRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipXM10486GRGBVExtendProperty') }),
  ],
  'ChipXM10486GRGBVExtendProperty',
);
export interface ChipXM10486GRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: bigint[];
  IsUseNewModule?: boolean;
  FrameRate?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  RRemovePointDectLevel?: number;
  RTheFirstDarkCompensation?: number;
  GTheFirstDarkCompensation?: number;
  BTheFirstDarkCompensation?: number;
  RefreshRate?: number;
  GclkFreqInteger?: number;
  GclkFreqDecimal?: number;
  GclkNumber?: number;
  GrayValue?: number;
  IsAdvancedMode: boolean;
  ConfigRegisterNum?: number;
}
export interface ChipXM10486GRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegisterArray: bigint[];
  IsUseNewModule?: boolean;
  FrameRate?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  RRemovePointDectLevel?: number;
  RTheFirstDarkCompensation?: number;
  GTheFirstDarkCompensation?: number;
  BTheFirstDarkCompensation?: number;
  RefreshRate?: number;
  GclkFreqInteger?: number;
  GclkFreqDecimal?: number;
  GclkNumber?: number;
  GrayValue?: number;
  IsAdvancedMode: boolean;
  ConfigRegisterNum?: number;
}
export interface ChipXM10486GRGBVExtendProperty extends ChipXM10486GRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipXM10486GRGBVExtendProperty';
}
export interface ChipXM10486GRGBVExtendPropertyEncoded extends ChipXM10486GRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipXM10486GRGBVExtendProperty';
}
