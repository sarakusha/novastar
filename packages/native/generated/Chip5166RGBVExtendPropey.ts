import * as t from 'io-ts';
import {
  ChipMBI5166ExtendProperty,
  ChipMBI5166ExtendPropertyEncoded,
} from './ChipMBI5166ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip5166RGBVExtendPropeyBase: t.Type<
  Chip5166RGBVExtendPropeyBase,
  Chip5166RGBVExtendPropeyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipMBI5166ExtendProperty, // #62703
      GreenProperty: ChipMBI5166ExtendProperty, // #62705
      BlueProperty: ChipMBI5166ExtendProperty, // #62707
      VRedProperty: ChipMBI5166ExtendProperty, // #62709
    }),
  ],
  'Chip5166RGBVExtendPropeyBase',
);
/**
 * Codec for {@link Chip5166RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:62701
 */
export const Chip5166RGBVExtendPropey: t.Type<
  Chip5166RGBVExtendPropey,
  Chip5166RGBVExtendPropeyEncoded,
  unknown
> = t.intersection(
  [
    Chip5166RGBVExtendPropeyBase,
    t.partial({ '@_xsi:type': t.literal('Chip5166RGBVExtendPropey') }),
  ],
  'Chip5166RGBVExtendPropey',
);
export interface Chip5166RGBVExtendPropeyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipMBI5166ExtendProperty;
  GreenProperty?: ChipMBI5166ExtendProperty;
  BlueProperty?: ChipMBI5166ExtendProperty;
  VRedProperty?: ChipMBI5166ExtendProperty;
}
export interface Chip5166RGBVExtendPropeyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipMBI5166ExtendPropertyEncoded;
  GreenProperty?: ChipMBI5166ExtendPropertyEncoded;
  BlueProperty?: ChipMBI5166ExtendPropertyEncoded;
  VRedProperty?: ChipMBI5166ExtendPropertyEncoded;
}
export interface Chip5166RGBVExtendPropey extends Chip5166RGBVExtendPropeyBase {
  '@_xsi:type'?: 'Chip5166RGBVExtendPropey';
}
export interface Chip5166RGBVExtendPropeyEncoded extends Chip5166RGBVExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'Chip5166RGBVExtendPropey';
}
