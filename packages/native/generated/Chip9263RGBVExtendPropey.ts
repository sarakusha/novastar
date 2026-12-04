import * as t from 'io-ts';
import {
  ChipMY9263ExtendProperty,
  ChipMY9263ExtendPropertyEncoded,
} from './ChipMY9263ExtendProperty'; // import
import {
  ChipMY9263ExtendPropertyBase,
  ChipMY9263ExtendPropertyBaseEncoded,
} from './ChipMY9263ExtendProperty';
export const Chip9263RGBVExtendPropeyBase: t.Type<
  Chip9263RGBVExtendPropeyBase,
  Chip9263RGBVExtendPropeyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipMY9263ExtendPropertyBase,
    t.partial({
      RedProperty: ChipMY9263ExtendProperty, // #45440
      GreenProperty: ChipMY9263ExtendProperty, // #45442
      BlueProperty: ChipMY9263ExtendProperty, // #45444
      VRedProperty: ChipMY9263ExtendProperty, // #45446
    }),
  ],
  'Chip9263RGBVExtendPropeyBase',
);
/**
 * Codec for {@link Chip9263RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:45439
 */
export const Chip9263RGBVExtendPropey: t.Type<
  Chip9263RGBVExtendPropey,
  Chip9263RGBVExtendPropeyEncoded,
  unknown
> = t.intersection(
  [
    Chip9263RGBVExtendPropeyBase,
    t.partial({ '@_xsi:type': t.literal('Chip9263RGBVExtendPropey') }),
  ],
  'Chip9263RGBVExtendPropey',
);
export interface Chip9263RGBVExtendPropeyBase extends ChipMY9263ExtendPropertyBase {
  RedProperty?: ChipMY9263ExtendProperty;
  GreenProperty?: ChipMY9263ExtendProperty;
  BlueProperty?: ChipMY9263ExtendProperty;
  VRedProperty?: ChipMY9263ExtendProperty;
}
export interface Chip9263RGBVExtendPropeyBaseEncoded extends ChipMY9263ExtendPropertyBaseEncoded {
  RedProperty?: ChipMY9263ExtendPropertyEncoded;
  GreenProperty?: ChipMY9263ExtendPropertyEncoded;
  BlueProperty?: ChipMY9263ExtendPropertyEncoded;
  VRedProperty?: ChipMY9263ExtendPropertyEncoded;
}
export interface Chip9263RGBVExtendPropey extends Chip9263RGBVExtendPropeyBase {
  '@_xsi:type'?: 'Chip9263RGBVExtendPropey';
}
export interface Chip9263RGBVExtendPropeyEncoded extends Chip9263RGBVExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'Chip9263RGBVExtendPropey';
}
