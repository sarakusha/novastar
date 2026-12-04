import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS6853ExtendPropertyBase: t.Type<
  ChipLS6853ExtendPropertyBase,
  ChipLS6853ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS6853ExtendPropertyBase');
/**
 * Codec for {@link ChipLS6853ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS6853.decompiled.cs:566
 */
export const ChipLS6853ExtendProperty: t.Type<
  ChipLS6853ExtendProperty,
  ChipLS6853ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS6853ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS6853ExtendProperty') }),
  ],
  'ChipLS6853ExtendProperty',
);
export interface ChipLS6853ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS6853ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS6853ExtendProperty extends ChipLS6853ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS6853ExtendProperty';
}
export interface ChipLS6853ExtendPropertyEncoded extends ChipLS6853ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS6853ExtendProperty';
}
