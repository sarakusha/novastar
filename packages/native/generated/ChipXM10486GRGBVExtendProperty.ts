import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipXM10486GRGBVExtendPropertyBase: t.Type<
  ChipXM10486GRGBVExtendPropertyBase,
  ChipXM10486GRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt64, 'ulong'), // #472
      IsAdvancedMode: common.Bool_true,
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #62
      FrameRate: common.Numeric, // #64
      SpecialDataLen: common.Int32, // #66
      SpecialRegisterAddr: common.UInt32, // #68
      RRemovePointDectLevel: common.UInt8, // #265
      RTheFirstDarkCompensation: common.UInt16, // #303
      GTheFirstDarkCompensation: common.UInt16, // #316
      BTheFirstDarkCompensation: common.UInt16, // #329
      RefreshRate: common.UInt16, // #394
      GclkFreqInteger: common.UInt16, // #407
      GclkFreqDecimal: common.UInt16, // #420
      GclkNumber: common.UInt16, // #433
      GrayValue: common.UInt16, // #602
      ConfigRegisterNum: common.Int32,
    }),
  ],
  'ChipXM10486GRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipXM10486GRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipXM10486G.decompiled.cs:55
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
export type ChipXM10486GRGBVExtendPropertyBaseEncoded = ChipXM10486GRGBVExtendPropertyBase;
export interface ChipXM10486GRGBVExtendProperty extends ChipXM10486GRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipXM10486GRGBVExtendProperty';
}
export type ChipXM10486GRGBVExtendPropertyEncoded = ChipXM10486GRGBVExtendProperty;
