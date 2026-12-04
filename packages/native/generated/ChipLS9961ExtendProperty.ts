import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9961ExtendPropertyBase: t.Type<
  ChipLS9961ExtendPropertyBase,
  ChipLS9961ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9961ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9961ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9961.decompiled.cs:42
 */
export const ChipLS9961ExtendProperty: t.Type<
  ChipLS9961ExtendProperty,
  ChipLS9961ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9961ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9961ExtendProperty') }),
  ],
  'ChipLS9961ExtendProperty',
);
export interface ChipLS9961ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9961ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9961ExtendProperty extends ChipLS9961ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9961ExtendProperty';
}
export interface ChipLS9961ExtendPropertyEncoded extends ChipLS9961ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9961ExtendProperty';
}
