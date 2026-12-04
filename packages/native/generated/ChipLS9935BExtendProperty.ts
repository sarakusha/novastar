import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9935BExtendPropertyBase: t.Type<
  ChipLS9935BExtendPropertyBase,
  ChipLS9935BExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9935BExtendPropertyBase');
/**
 * Codec for {@link ChipLS9935BExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9935B.decompiled.cs:43
 */
export const ChipLS9935BExtendProperty: t.Type<
  ChipLS9935BExtendProperty,
  ChipLS9935BExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9935BExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9935BExtendProperty') }),
  ],
  'ChipLS9935BExtendProperty',
);
export interface ChipLS9935BExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9935BExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9935BExtendProperty extends ChipLS9935BExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9935BExtendProperty';
}
export interface ChipLS9935BExtendPropertyEncoded extends ChipLS9935BExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9935BExtendProperty';
}
