import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9919ExtendPropertyBase: t.Type<
  ChipLS9919ExtendPropertyBase,
  ChipLS9919ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9919ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9919ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9919.decompiled.cs:41
 */
export const ChipLS9919ExtendProperty: t.Type<
  ChipLS9919ExtendProperty,
  ChipLS9919ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9919ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9919ExtendProperty') }),
  ],
  'ChipLS9919ExtendProperty',
);
export interface ChipLS9919ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9919ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9919ExtendProperty extends ChipLS9919ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9919ExtendProperty';
}
export interface ChipLS9919ExtendPropertyEncoded extends ChipLS9919ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9919ExtendProperty';
}
