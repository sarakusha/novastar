import * as t from 'io-ts';
import {
  ChipMY9862RGBExtendPropertyBase,
  ChipMY9862RGBExtendPropertyBaseEncoded,
} from './ChipMY9862RGBExtendProperty';
export const ChipMY9862ARGBExtendPropertyBase: t.Type<
  ChipMY9862ARGBExtendPropertyBase,
  ChipMY9862ARGBExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [ChipMY9862RGBExtendPropertyBase, t.partial({})],
  'ChipMY9862ARGBExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9862ARGBExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:59113
 */
export const ChipMY9862ARGBExtendProperty: t.Type<
  ChipMY9862ARGBExtendProperty,
  ChipMY9862ARGBExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMY9862ARGBExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMY9862ARGBExtendProperty') }),
  ],
  'ChipMY9862ARGBExtendProperty',
);
export interface ChipMY9862ARGBExtendPropertyBase extends ChipMY9862RGBExtendPropertyBase {}
export interface ChipMY9862ARGBExtendPropertyBaseEncoded extends ChipMY9862RGBExtendPropertyBaseEncoded {}
export interface ChipMY9862ARGBExtendProperty extends ChipMY9862ARGBExtendPropertyBase {
  '@_xsi:type'?: 'ChipMY9862ARGBExtendProperty';
}
export interface ChipMY9862ARGBExtendPropertyEncoded extends ChipMY9862ARGBExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMY9862ARGBExtendProperty';
}
