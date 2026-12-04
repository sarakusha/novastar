import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipLYD2200ExtendPropertyBase: t.Type<
  ChipLYD2200ExtendPropertyBase,
  ChipLYD2200ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({}),
  ],
  'ChipLYD2200ExtendPropertyBase',
);
/**
 * Codec for {@link ChipLYD2200ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLYD2200.decompiled.cs:1054
 */
export const ChipLYD2200ExtendProperty: t.Type<
  ChipLYD2200ExtendProperty,
  ChipLYD2200ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLYD2200ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLYD2200ExtendProperty') }),
  ],
  'ChipLYD2200ExtendProperty',
);
export interface ChipLYD2200ExtendPropertyBase extends ChipBaseExtendPropey {
  RegValue: number[];
}
export interface ChipLYD2200ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegValue: number[];
}
export interface ChipLYD2200ExtendProperty extends ChipLYD2200ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLYD2200ExtendProperty';
}
export interface ChipLYD2200ExtendPropertyEncoded extends ChipLYD2200ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLYD2200ExtendProperty';
}
