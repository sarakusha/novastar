import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip5253ExtendPropertyBase: t.Type<
  Chip5253ExtendPropertyBase,
  Chip5253ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      FirstSweepElimination: common.UInt8, // #49067
    }),
  ],
  'Chip5253ExtendPropertyBase',
);
/**
 * Codec for {@link Chip5253ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:49064
 */
export const Chip5253ExtendProperty: t.Type<
  Chip5253ExtendProperty,
  Chip5253ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [Chip5253ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('Chip5253ExtendProperty') })],
  'Chip5253ExtendProperty',
);
export interface Chip5253ExtendPropertyBase extends ChipBaseExtendPropey {
  FirstSweepElimination?: number;
}
export interface Chip5253ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  FirstSweepElimination?: number;
}
export interface Chip5253ExtendProperty extends Chip5253ExtendPropertyBase {
  '@_xsi:type'?: 'Chip5253ExtendProperty';
}
export interface Chip5253ExtendPropertyEncoded extends Chip5253ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'Chip5253ExtendProperty';
}
