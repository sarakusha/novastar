import * as t from 'io-ts';
import {
  Chip16169sExtendProperty,
  Chip16169sExtendPropertyEncoded,
} from './Chip16169sExtendProperty'; // import
import {
  CustomRegExtendPropertyBaseBase,
  CustomRegExtendPropertyBaseBaseEncoded,
} from './CustomRegExtendPropertyBase';
export const Chip16169sRGBExtendPropertyBase: t.Type<
  Chip16169sRGBExtendPropertyBase,
  Chip16169sRGBExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    CustomRegExtendPropertyBaseBase,
    t.partial({
      RedProperty: Chip16169sExtendProperty, // #68963
      GreenProperty: Chip16169sExtendProperty, // #68965
      BlueProperty: Chip16169sExtendProperty, // #68967
    }),
  ],
  'Chip16169sRGBExtendPropertyBase',
);
/**
 * Codec for {@link Chip16169sRGBExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:68962
 */
export const Chip16169sRGBExtendProperty: t.Type<
  Chip16169sRGBExtendProperty,
  Chip16169sRGBExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    Chip16169sRGBExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('Chip16169sRGBExtendProperty') }),
  ],
  'Chip16169sRGBExtendProperty',
);
export interface Chip16169sRGBExtendPropertyBase extends CustomRegExtendPropertyBaseBase {
  RedProperty?: Chip16169sExtendProperty;
  GreenProperty?: Chip16169sExtendProperty;
  BlueProperty?: Chip16169sExtendProperty;
}
export interface Chip16169sRGBExtendPropertyBaseEncoded extends CustomRegExtendPropertyBaseBaseEncoded {
  RedProperty?: Chip16169sExtendPropertyEncoded;
  GreenProperty?: Chip16169sExtendPropertyEncoded;
  BlueProperty?: Chip16169sExtendPropertyEncoded;
}
export interface Chip16169sRGBExtendProperty extends Chip16169sRGBExtendPropertyBase {
  '@_xsi:type'?: 'Chip16169sRGBExtendProperty';
}
export interface Chip16169sRGBExtendPropertyEncoded extends Chip16169sRGBExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'Chip16169sRGBExtendProperty';
}
