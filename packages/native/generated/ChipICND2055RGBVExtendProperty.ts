import * as t from 'io-ts';
import {
  ChipICND2055ExtendProperty,
  ChipICND2055ExtendPropertyEncoded,
} from './ChipICND2055ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2055RGBVExtendPropertyBase: t.Type<
  ChipICND2055RGBVExtendPropertyBase,
  ChipICND2055RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipICND2055ExtendProperty, // #48326
      GreenProperty: ChipICND2055ExtendProperty, // #48376
      BlueProperty: ChipICND2055ExtendProperty, // #48426
      VRedProperty: ChipICND2055ExtendProperty, // #48476
    }),
  ],
  'ChipICND2055RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2055RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:48325
 */
export const ChipICND2055RGBVExtendProperty: t.Type<
  ChipICND2055RGBVExtendProperty,
  ChipICND2055RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2055RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2055RGBVExtendProperty') }),
  ],
  'ChipICND2055RGBVExtendProperty',
);
export interface ChipICND2055RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipICND2055ExtendProperty;
  GreenProperty?: ChipICND2055ExtendProperty;
  BlueProperty?: ChipICND2055ExtendProperty;
  VRedProperty?: ChipICND2055ExtendProperty;
}
export interface ChipICND2055RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipICND2055ExtendPropertyEncoded;
  GreenProperty?: ChipICND2055ExtendPropertyEncoded;
  BlueProperty?: ChipICND2055ExtendPropertyEncoded;
  VRedProperty?: ChipICND2055ExtendPropertyEncoded;
}
export interface ChipICND2055RGBVExtendProperty extends ChipICND2055RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2055RGBVExtendProperty';
}
export interface ChipICND2055RGBVExtendPropertyEncoded extends ChipICND2055RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2055RGBVExtendProperty';
}
