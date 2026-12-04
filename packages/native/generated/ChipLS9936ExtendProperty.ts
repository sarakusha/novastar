import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9936ExtendPropertyBase: t.Type<
  ChipLS9936ExtendPropertyBase,
  ChipLS9936ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9936ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9936ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9936.decompiled.cs:41
 */
export const ChipLS9936ExtendProperty: t.Type<
  ChipLS9936ExtendProperty,
  ChipLS9936ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9936ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9936ExtendProperty') }),
  ],
  'ChipLS9936ExtendProperty',
);
export interface ChipLS9936ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9936ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9936ExtendProperty extends ChipLS9936ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9936ExtendProperty';
}
export interface ChipLS9936ExtendPropertyEncoded extends ChipLS9936ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9936ExtendProperty';
}
