import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9937ExtendPropertyBase: t.Type<
  ChipLS9937ExtendPropertyBase,
  ChipLS9937ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9937ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9937ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9937.decompiled.cs:43
 */
export const ChipLS9937ExtendProperty: t.Type<
  ChipLS9937ExtendProperty,
  ChipLS9937ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9937ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9937ExtendProperty') }),
  ],
  'ChipLS9937ExtendProperty',
);
export interface ChipLS9937ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9937ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9937ExtendProperty extends ChipLS9937ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9937ExtendProperty';
}
export interface ChipLS9937ExtendPropertyEncoded extends ChipLS9937ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9937ExtendProperty';
}
