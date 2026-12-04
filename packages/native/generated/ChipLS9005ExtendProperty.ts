import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9005ExtendPropertyBase: t.Type<
  ChipLS9005ExtendPropertyBase,
  ChipLS9005ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9005ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9005ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9005.decompiled.cs:91
 */
export const ChipLS9005ExtendProperty: t.Type<
  ChipLS9005ExtendProperty,
  ChipLS9005ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9005ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9005ExtendProperty') }),
  ],
  'ChipLS9005ExtendProperty',
);
export interface ChipLS9005ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9005ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9005ExtendProperty extends ChipLS9005ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9005ExtendProperty';
}
export interface ChipLS9005ExtendPropertyEncoded extends ChipLS9005ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9005ExtendProperty';
}
