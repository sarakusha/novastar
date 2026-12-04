import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9928ExtendPropertyBase: t.Type<
  ChipLS9928ExtendPropertyBase,
  ChipLS9928ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9928ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9928ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9928.decompiled.cs:43
 */
export const ChipLS9928ExtendProperty: t.Type<
  ChipLS9928ExtendProperty,
  ChipLS9928ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9928ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9928ExtendProperty') }),
  ],
  'ChipLS9928ExtendProperty',
);
export interface ChipLS9928ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9928ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9928ExtendProperty extends ChipLS9928ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9928ExtendProperty';
}
export interface ChipLS9928ExtendPropertyEncoded extends ChipLS9928ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9928ExtendProperty';
}
