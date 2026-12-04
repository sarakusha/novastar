import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9956ExtendPropertyBase: t.Type<
  ChipLS9956ExtendPropertyBase,
  ChipLS9956ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9956ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9956ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9956.decompiled.cs:47
 */
export const ChipLS9956ExtendProperty: t.Type<
  ChipLS9956ExtendProperty,
  ChipLS9956ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9956ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9956ExtendProperty') }),
  ],
  'ChipLS9956ExtendProperty',
);
export interface ChipLS9956ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9956ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9956ExtendProperty extends ChipLS9956ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9956ExtendProperty';
}
export interface ChipLS9956ExtendPropertyEncoded extends ChipLS9956ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9956ExtendProperty';
}
