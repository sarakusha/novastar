import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9001HExtendPropertyBase: t.Type<
  ChipLS9001HExtendPropertyBase,
  ChipLS9001HExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9001HExtendPropertyBase');
/**
 * Codec for {@link ChipLS9001HExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9001H.decompiled.cs:88
 */
export const ChipLS9001HExtendProperty: t.Type<
  ChipLS9001HExtendProperty,
  ChipLS9001HExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9001HExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9001HExtendProperty') }),
  ],
  'ChipLS9001HExtendProperty',
);
export interface ChipLS9001HExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9001HExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9001HExtendProperty extends ChipLS9001HExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9001HExtendProperty';
}
export interface ChipLS9001HExtendPropertyEncoded extends ChipLS9001HExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9001HExtendProperty';
}
