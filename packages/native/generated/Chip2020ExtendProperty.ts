import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const Chip2020ExtendPropertyBase: t.Type<
  Chip2020ExtendPropertyBase,
  Chip2020ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      BrightnessGain: common.Int32, // #55734
    }),
  ],
  'Chip2020ExtendPropertyBase',
);
/**
 * Codec for {@link Chip2020ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:55730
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
export type Chip2020ExtendPropertyBaseEncoded = Chip2020ExtendPropertyBase;
export interface Chip2020ExtendProperty extends Chip2020ExtendPropertyBase {
  '@_xsi:type'?: 'Chip2020ExtendProperty';
}
export type Chip2020ExtendPropertyEncoded = Chip2020ExtendProperty;
