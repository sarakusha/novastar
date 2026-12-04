import * as t from 'io-ts';
import {
  Chip5153RGBVExtendPropeyBase,
  Chip5153RGBVExtendPropeyBaseEncoded,
} from './Chip5153RGBVExtendPropey';
export const Chip5252RGBVExtendPropeyBase: t.Type<
  Chip5252RGBVExtendPropeyBase,
  Chip5252RGBVExtendPropeyBaseEncoded,
  unknown
> = t.intersection([Chip5153RGBVExtendPropeyBase, t.partial({})], 'Chip5252RGBVExtendPropeyBase');
/**
 * Codec for {@link Chip5252RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:43341
 */
export const Chip5252RGBVExtendPropey: t.Type<
  Chip5252RGBVExtendPropey,
  Chip5252RGBVExtendPropeyEncoded,
  unknown
> = t.intersection(
  [
    Chip5252RGBVExtendPropeyBase,
    t.partial({ '@_xsi:type': t.literal('Chip5252RGBVExtendPropey') }),
  ],
  'Chip5252RGBVExtendPropey',
);
export interface Chip5252RGBVExtendPropeyBase extends Chip5153RGBVExtendPropeyBase {}
export interface Chip5252RGBVExtendPropeyBaseEncoded extends Chip5153RGBVExtendPropeyBaseEncoded {}
export interface Chip5252RGBVExtendPropey extends Chip5252RGBVExtendPropeyBase {
  '@_xsi:type'?: 'Chip5252RGBVExtendPropey';
}
export interface Chip5252RGBVExtendPropeyEncoded extends Chip5252RGBVExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'Chip5252RGBVExtendPropey';
}
