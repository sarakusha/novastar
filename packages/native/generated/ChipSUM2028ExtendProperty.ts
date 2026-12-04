import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSUM2028ExtendPropertyBase: t.Type<
  ChipSUM2028ExtendPropertyBase,
  ChipSUM2028ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      ColorCompensate: common.Int32_4, // #64939
      UpdataType: common.Bool_true, // #64952
      OEType: common.Bool_true, // #64978
      SetDisapparate: common.UInt8_1,
    }),
    t.partial({
      SetFrequency: common.UInt8, // #64965
      SetConstantCurrent: common.UInt8,
    }),
  ],
  'ChipSUM2028ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSUM2028ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:64913
 */
export const ChipSUM2028ExtendProperty: t.Type<
  ChipSUM2028ExtendProperty,
  ChipSUM2028ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSUM2028ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSUM2028ExtendProperty') }),
  ],
  'ChipSUM2028ExtendProperty',
);
export interface ChipSUM2028ExtendPropertyBase extends ChipBaseExtendPropey {
  ColorCompensate: number;
  SetFrequency?: number;
  UpdataType: boolean;
  OEType: boolean;
  SetConstantCurrent?: number;
  SetDisapparate: number;
}
export interface ChipSUM2028ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  ColorCompensate: number;
  SetFrequency?: number;
  UpdataType: boolean;
  OEType: boolean;
  SetConstantCurrent?: number;
  SetDisapparate: number;
}
export interface ChipSUM2028ExtendProperty extends ChipSUM2028ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSUM2028ExtendProperty';
}
export interface ChipSUM2028ExtendPropertyEncoded extends ChipSUM2028ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSUM2028ExtendProperty';
}
