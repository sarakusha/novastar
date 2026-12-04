import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9937DExtendPropertyBase: t.Type<
  ChipLS9937DExtendPropertyBase,
  ChipLS9937DExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9937DExtendPropertyBase');
/**
 * Codec for {@link ChipLS9937DExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9937D.decompiled.cs:44
 */
export const ChipLS9937DExtendProperty: t.Type<
  ChipLS9937DExtendProperty,
  ChipLS9937DExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9937DExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9937DExtendProperty') }),
  ],
  'ChipLS9937DExtendProperty',
);
export interface ChipLS9937DExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9937DExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9937DExtendProperty extends ChipLS9937DExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9937DExtendProperty';
}
export interface ChipLS9937DExtendPropertyEncoded extends ChipLS9937DExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9937DExtendProperty';
}
