import * as t from 'io-ts';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTLC5945ExtendPropertyBase: t.Type<
  ChipTLC5945ExtendPropertyBase,
  ChipTLC5945ExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipBaseExtendPropey, t.partial({})], 'ChipTLC5945ExtendPropertyBase');
/**
 * Codec for {@link ChipTLC5945ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTLC5945.decompiled.cs:914
 */
export const ChipTLC5945ExtendProperty: t.Type<
  ChipTLC5945ExtendProperty,
  ChipTLC5945ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTLC5945ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTLC5945ExtendProperty') }),
  ],
  'ChipTLC5945ExtendProperty',
);
export interface ChipTLC5945ExtendPropertyBase extends ChipBaseExtendPropey {}
export interface ChipTLC5945ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {}
export interface ChipTLC5945ExtendProperty extends ChipTLC5945ExtendPropertyBase {
  '@_xsi:type'?: 'ChipTLC5945ExtendProperty';
}
export interface ChipTLC5945ExtendPropertyEncoded extends ChipTLC5945ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTLC5945ExtendProperty';
}
