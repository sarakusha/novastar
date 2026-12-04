import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipXM11920GRGBVExtendPropertyBase: t.Type<
  ChipXM11920GRGBVExtendPropertyBase,
  ChipXM11920GRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt64, 'ulong'), // #954
      ConfigRegisterNum: common.Int32_16, // #1034
      IsAdvancedMode: common.Bool_true,
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #1046
      SpecialDataLen: common.Int32, // #1421
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipXM11920GRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipXM11920GRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipXM11920G.decompiled.cs:945
 */
export const ChipXM11920GRGBVExtendProperty: t.Type<
  ChipXM11920GRGBVExtendProperty,
  ChipXM11920GRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipXM11920GRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipXM11920GRGBVExtendProperty') }),
  ],
  'ChipXM11920GRGBVExtendProperty',
);
export interface ChipXM11920GRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: bigint[];
  IsUseNewModule?: boolean;
  ConfigRegisterNum: number;
  IsAdvancedMode: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipXM11920GRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegisterArray: bigint[];
  IsUseNewModule?: boolean;
  ConfigRegisterNum: number;
  IsAdvancedMode: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipXM11920GRGBVExtendProperty extends ChipXM11920GRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipXM11920GRGBVExtendProperty';
}
export interface ChipXM11920GRGBVExtendPropertyEncoded extends ChipXM11920GRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipXM11920GRGBVExtendProperty';
}
