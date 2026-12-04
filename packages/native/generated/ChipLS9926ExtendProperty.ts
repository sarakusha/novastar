import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9926ExtendPropertyBase: t.Type<
  ChipLS9926ExtendPropertyBase,
  ChipLS9926ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9926ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9926ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9926.decompiled.cs:44
 */
export const ChipLS9926ExtendProperty: t.Type<
  ChipLS9926ExtendProperty,
  ChipLS9926ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9926ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9926ExtendProperty') }),
  ],
  'ChipLS9926ExtendProperty',
);
export interface ChipLS9926ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9926ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9926ExtendProperty extends ChipLS9926ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9926ExtendProperty';
}
export interface ChipLS9926ExtendPropertyEncoded extends ChipLS9926ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9926ExtendProperty';
}
