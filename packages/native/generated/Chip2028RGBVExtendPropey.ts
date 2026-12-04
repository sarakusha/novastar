import * as t from 'io-ts';
import {
  ChipSUM2028ExtendProperty,
  ChipSUM2028ExtendPropertyEncoded,
} from './ChipSUM2028ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip2028RGBVExtendPropeyBase: t.Type<
  Chip2028RGBVExtendPropeyBase,
  Chip2028RGBVExtendPropeyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipSUM2028ExtendProperty, // #62757
      GreenProperty: ChipSUM2028ExtendProperty, // #62759
      BlueProperty: ChipSUM2028ExtendProperty, // #62761
      VRedProperty: ChipSUM2028ExtendProperty, // #62763
    }),
  ],
  'Chip2028RGBVExtendPropeyBase',
);
/**
 * Codec for {@link Chip2028RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:62755
 */
export const Chip2028RGBVExtendPropey: t.Type<
  Chip2028RGBVExtendPropey,
  Chip2028RGBVExtendPropeyEncoded,
  unknown
> = t.intersection(
  [
    Chip2028RGBVExtendPropeyBase,
    t.partial({ '@_xsi:type': t.literal('Chip2028RGBVExtendPropey') }),
  ],
  'Chip2028RGBVExtendPropey',
);
export interface Chip2028RGBVExtendPropeyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipSUM2028ExtendProperty;
  GreenProperty?: ChipSUM2028ExtendProperty;
  BlueProperty?: ChipSUM2028ExtendProperty;
  VRedProperty?: ChipSUM2028ExtendProperty;
}
export interface Chip2028RGBVExtendPropeyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipSUM2028ExtendPropertyEncoded;
  GreenProperty?: ChipSUM2028ExtendPropertyEncoded;
  BlueProperty?: ChipSUM2028ExtendPropertyEncoded;
  VRedProperty?: ChipSUM2028ExtendPropertyEncoded;
}
export interface Chip2028RGBVExtendPropey extends Chip2028RGBVExtendPropeyBase {
  '@_xsi:type'?: 'Chip2028RGBVExtendPropey';
}
export interface Chip2028RGBVExtendPropeyEncoded extends Chip2028RGBVExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'Chip2028RGBVExtendPropey';
}
