import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9929ExtendPropertyBase: t.Type<
  ChipLS9929ExtendPropertyBase,
  ChipLS9929ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9929ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9929ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9929.decompiled.cs:42
 */
export const ChipLS9929ExtendProperty: t.Type<
  ChipLS9929ExtendProperty,
  ChipLS9929ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9929ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9929ExtendProperty') }),
  ],
  'ChipLS9929ExtendProperty',
);
export interface ChipLS9929ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9929ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9929ExtendProperty extends ChipLS9929ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9929ExtendProperty';
}
export interface ChipLS9929ExtendPropertyEncoded extends ChipLS9929ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9929ExtendProperty';
}
