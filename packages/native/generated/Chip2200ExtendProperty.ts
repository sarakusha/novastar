import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip2200ExtendPropertyBase: t.Type<
  Chip2200ExtendPropertyBase,
  Chip2200ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RegisterList: common.Base64, // #55693
    }),
  ],
  'Chip2200ExtendPropertyBase',
);
/**
 * Codec for {@link Chip2200ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:55675
 */
export const Chip2200ExtendProperty: t.Type<
  Chip2200ExtendProperty,
  Chip2200ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [Chip2200ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('Chip2200ExtendProperty') })],
  'Chip2200ExtendProperty',
);
export interface Chip2200ExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterList?: Uint8Array;
}
export interface Chip2200ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegisterList?: string;
}
export interface Chip2200ExtendProperty extends Chip2200ExtendPropertyBase {
  '@_xsi:type'?: 'Chip2200ExtendProperty';
}
export interface Chip2200ExtendPropertyEncoded extends Chip2200ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'Chip2200ExtendProperty';
}
