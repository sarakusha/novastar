import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9001BExtendPropertyBase: t.Type<
  ChipLS9001BExtendPropertyBase,
  ChipLS9001BExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9001BExtendPropertyBase');
/**
 * Codec for {@link ChipLS9001BExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9001B.decompiled.cs:652
 */
export const ChipLS9001BExtendProperty: t.Type<
  ChipLS9001BExtendProperty,
  ChipLS9001BExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9001BExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9001BExtendProperty') }),
  ],
  'ChipLS9001BExtendProperty',
);
export interface ChipLS9001BExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9001BExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9001BExtendProperty extends ChipLS9001BExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9001BExtendProperty';
}
export interface ChipLS9001BExtendPropertyEncoded extends ChipLS9001BExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9001BExtendProperty';
}
