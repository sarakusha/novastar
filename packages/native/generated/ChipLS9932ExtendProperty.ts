import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9932ExtendPropertyBase: t.Type<
  ChipLS9932ExtendPropertyBase,
  ChipLS9932ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9932ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9932ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9932.decompiled.cs:626
 */
export const ChipLS9932ExtendProperty: t.Type<
  ChipLS9932ExtendProperty,
  ChipLS9932ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9932ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9932ExtendProperty') }),
  ],
  'ChipLS9932ExtendProperty',
);
export interface ChipLS9932ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9932ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9932ExtendProperty extends ChipLS9932ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9932ExtendProperty';
}
export interface ChipLS9932ExtendPropertyEncoded extends ChipLS9932ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9932ExtendProperty';
}
