import * as t from 'io-ts';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS9952ExtendPropertyBase: t.Type<
  ChipLS9952ExtendPropertyBase,
  ChipLS9952ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipLSExtendPropertyBase, t.partial({})], 'ChipLS9952ExtendPropertyBase');
/**
 * Codec for {@link ChipLS9952ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9952.decompiled.cs:568
 */
export const ChipLS9952ExtendProperty: t.Type<
  ChipLS9952ExtendProperty,
  ChipLS9952ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9952ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9952ExtendProperty') }),
  ],
  'ChipLS9952ExtendProperty',
);
export interface ChipLS9952ExtendPropertyBase extends ChipLSExtendPropertyBase {}
export interface ChipLS9952ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {}
export interface ChipLS9952ExtendProperty extends ChipLS9952ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9952ExtendProperty';
}
export interface ChipLS9952ExtendPropertyEncoded extends ChipLS9952ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9952ExtendProperty';
}
