import * as t from 'io-ts';
import {
  Chip5166RGBVExtendPropeyBase,
  Chip5166RGBVExtendPropeyBaseEncoded,
} from './Chip5166RGBVExtendPropey';
export const Chip5266RGBVExtendPropeyBase: t.Type<
  Chip5266RGBVExtendPropeyBase,
  Chip5266RGBVExtendPropeyBaseEncoded,
  unknown
> = t.intersection([Chip5166RGBVExtendPropeyBase, t.partial({})], 'Chip5266RGBVExtendPropeyBase');
/**
 * Codec for {@link Chip5266RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:65144
 */
export const Chip5266RGBVExtendPropey: t.Type<
  Chip5266RGBVExtendPropey,
  Chip5266RGBVExtendPropeyEncoded,
  unknown
> = t.intersection(
  [
    Chip5266RGBVExtendPropeyBase,
    t.partial({ '@_xsi:type': t.literal('Chip5266RGBVExtendPropey') }),
  ],
  'Chip5266RGBVExtendPropey',
);
export interface Chip5266RGBVExtendPropeyBase extends Chip5166RGBVExtendPropeyBase {}
export interface Chip5266RGBVExtendPropeyBaseEncoded extends Chip5166RGBVExtendPropeyBaseEncoded {}
export interface Chip5266RGBVExtendPropey extends Chip5266RGBVExtendPropeyBase {
  '@_xsi:type'?: 'Chip5266RGBVExtendPropey';
}
export interface Chip5266RGBVExtendPropeyEncoded extends Chip5266RGBVExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'Chip5266RGBVExtendPropey';
}
