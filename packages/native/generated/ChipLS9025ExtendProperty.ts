import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9025ExtendPropertyBase: t.Type<
  ChipLS9025ExtendPropertyBase,
  ChipLS9025ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9025ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9025ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9025.decompiled.cs:87
 */
export const ChipLS9025ExtendProperty: t.Type<
  ChipLS9025ExtendProperty,
  ChipLS9025ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9025ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9025ExtendProperty') }),
  ],
  'ChipLS9025ExtendProperty',
);
export interface ChipLS9025ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9025ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9025ExtendProperty extends ChipLS9025ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9025ExtendProperty';
}
export interface ChipLS9025ExtendPropertyEncoded extends ChipLS9025ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9025ExtendProperty';
}
