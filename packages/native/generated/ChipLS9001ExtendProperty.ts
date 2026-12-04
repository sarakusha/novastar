import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9001ExtendPropertyBase: t.Type<
  ChipLS9001ExtendPropertyBase,
  ChipLS9001ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9001ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9001ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9001.decompiled.cs:88
 */
export const ChipLS9001ExtendProperty: t.Type<
  ChipLS9001ExtendProperty,
  ChipLS9001ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9001ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9001ExtendProperty') }),
  ],
  'ChipLS9001ExtendProperty',
);
export interface ChipLS9001ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9001ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9001ExtendProperty extends ChipLS9001ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9001ExtendProperty';
}
export interface ChipLS9001ExtendPropertyEncoded extends ChipLS9001ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9001ExtendProperty';
}
