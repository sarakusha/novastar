import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9931ExtendPropertyBase: t.Type<
  ChipLS9931ExtendPropertyBase,
  ChipLS9931ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9931ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9931ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9931.decompiled.cs:641
 */
export const ChipLS9931ExtendProperty: t.Type<
  ChipLS9931ExtendProperty,
  ChipLS9931ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9931ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9931ExtendProperty') }),
  ],
  'ChipLS9931ExtendProperty',
);
export interface ChipLS9931ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9931ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9931ExtendProperty extends ChipLS9931ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9931ExtendProperty';
}
export interface ChipLS9931ExtendPropertyEncoded extends ChipLS9931ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9931ExtendProperty';
}
