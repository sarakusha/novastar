import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9930ExtendPropertyBase: t.Type<
  ChipLS9930ExtendPropertyBase,
  ChipLS9930ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9930ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9930ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9930.decompiled.cs:46
 */
export const ChipLS9930ExtendProperty: t.Type<
  ChipLS9930ExtendProperty,
  ChipLS9930ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9930ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9930ExtendProperty') }),
  ],
  'ChipLS9930ExtendProperty',
);
export interface ChipLS9930ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9930ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9930ExtendProperty extends ChipLS9930ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9930ExtendProperty';
}
export interface ChipLS9930ExtendPropertyEncoded extends ChipLS9930ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9930ExtendProperty';
}
