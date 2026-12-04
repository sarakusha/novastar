import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip2020ExtendPropertyBase: t.Type<
  Chip2020ExtendPropertyBase,
  Chip2020ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      BrightnessGain: common.Int32, // #58125
    }),
  ],
  'Chip2020ExtendPropertyBase',
);
/**
 * Codec for {@link Chip2020ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:58122
 */
export const Chip2020ExtendProperty: t.Type<
  Chip2020ExtendProperty,
  Chip2020ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [Chip2020ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('Chip2020ExtendProperty') })],
  'Chip2020ExtendProperty',
);
export interface Chip2020ExtendPropertyBase extends ChipBaseExtendPropey {
  BrightnessGain?: number;
}
export interface Chip2020ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  BrightnessGain?: number;
}
export interface Chip2020ExtendProperty extends Chip2020ExtendPropertyBase {
  '@_xsi:type'?: 'Chip2020ExtendProperty';
}
export interface Chip2020ExtendPropertyEncoded extends Chip2020ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'Chip2020ExtendProperty';
}
