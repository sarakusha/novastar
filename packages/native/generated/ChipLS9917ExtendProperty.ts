import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9917ExtendPropertyBase: t.Type<
  ChipLS9917ExtendPropertyBase,
  ChipLS9917ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9917ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9917ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9917.decompiled.cs:43
 */
export const ChipLS9917ExtendProperty: t.Type<
  ChipLS9917ExtendProperty,
  ChipLS9917ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9917ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9917ExtendProperty') }),
  ],
  'ChipLS9917ExtendProperty',
);
export interface ChipLS9917ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9917ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9917ExtendProperty extends ChipLS9917ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9917ExtendProperty';
}
export interface ChipLS9917ExtendPropertyEncoded extends ChipLS9917ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9917ExtendProperty';
}
