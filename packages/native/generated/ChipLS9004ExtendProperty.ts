import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9004ExtendPropertyBase: t.Type<
  ChipLS9004ExtendPropertyBase,
  ChipLS9004ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9004ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9004ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9004.decompiled.cs:91
 */
export const ChipLS9004ExtendProperty: t.Type<
  ChipLS9004ExtendProperty,
  ChipLS9004ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9004ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9004ExtendProperty') }),
  ],
  'ChipLS9004ExtendProperty',
);
export interface ChipLS9004ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9004ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9004ExtendProperty extends ChipLS9004ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9004ExtendProperty';
}
export interface ChipLS9004ExtendPropertyEncoded extends ChipLS9004ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9004ExtendProperty';
}
