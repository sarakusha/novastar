import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9935ExtendPropertyBase: t.Type<
  ChipLS9935ExtendPropertyBase,
  ChipLS9935ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9935ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9935ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9935.decompiled.cs:41
 */
export const ChipLS9935ExtendProperty: t.Type<
  ChipLS9935ExtendProperty,
  ChipLS9935ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9935ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9935ExtendProperty') }),
  ],
  'ChipLS9935ExtendProperty',
);
export interface ChipLS9935ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9935ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9935ExtendProperty extends ChipLS9935ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9935ExtendProperty';
}
export interface ChipLS9935ExtendPropertyEncoded extends ChipLS9935ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9935ExtendProperty';
}
