import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9920ExtendPropertyBase: t.Type<
  ChipLS9920ExtendPropertyBase,
  ChipLS9920ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9920ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9920ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9920.decompiled.cs:41
 */
export const ChipLS9920ExtendProperty: t.Type<
  ChipLS9920ExtendProperty,
  ChipLS9920ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9920ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9920ExtendProperty') }),
  ],
  'ChipLS9920ExtendProperty',
);
export interface ChipLS9920ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9920ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9920ExtendProperty extends ChipLS9920ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9920ExtendProperty';
}
export interface ChipLS9920ExtendPropertyEncoded extends ChipLS9920ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9920ExtendProperty';
}
