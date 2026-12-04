import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipXM10480GRGBVExtendPropertyBase: t.Type<
  ChipXM10480GRGBVExtendPropertyBase,
  ChipXM10480GRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt64, 'ulong'), // #992
      ConfigRegisterNum: common.Int32_16, // #1018
      IsAdvancedMode: common.Bool_true,
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #934
      GrayCount: common.UInt8, // #1030
      RRemovePointDectLevel: common.UInt8, // #1444
      SpecialDataLen: common.Int32, // #1558
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipXM10480GRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipXM10480GRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipXM10480G.decompiled.cs:925
 */
export const ChipXM10480GRGBVExtendProperty: t.Type<
  ChipXM10480GRGBVExtendProperty,
  ChipXM10480GRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipXM10480GRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipXM10480GRGBVExtendProperty') }),
  ],
  'ChipXM10480GRGBVExtendProperty',
);
export interface ChipXM10480GRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: bigint[];
  IsUseNewModule?: boolean;
  GrayCount?: number;
  ConfigRegisterNum: number;
  IsAdvancedMode: boolean;
  RRemovePointDectLevel?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipXM10480GRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegisterArray: bigint[];
  IsUseNewModule?: boolean;
  GrayCount?: number;
  ConfigRegisterNum: number;
  IsAdvancedMode: boolean;
  RRemovePointDectLevel?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipXM10480GRGBVExtendProperty extends ChipXM10480GRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipXM10480GRGBVExtendProperty';
}
export interface ChipXM10480GRGBVExtendPropertyEncoded extends ChipXM10480GRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipXM10480GRGBVExtendProperty';
}
