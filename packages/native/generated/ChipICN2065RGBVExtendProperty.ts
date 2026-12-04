import * as t from 'io-ts';
import {
  ChipICN2065ExtendProperty,
  ChipICN2065ExtendPropertyEncoded,
} from './ChipICN2065ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICN2065RGBVExtendPropertyBase: t.Type<
  ChipICN2065RGBVExtendPropertyBase,
  ChipICN2065RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipICN2065ExtendProperty, // #51087
      GreenProperty: ChipICN2065ExtendProperty, // #51137
      BlueProperty: ChipICN2065ExtendProperty, // #51187
      VRedProperty: ChipICN2065ExtendProperty, // #51237
    }),
  ],
  'ChipICN2065RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICN2065RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:51085
 */
export const ChipICN2065RGBVExtendProperty: t.Type<
  ChipICN2065RGBVExtendProperty,
  ChipICN2065RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICN2065RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICN2065RGBVExtendProperty') }),
  ],
  'ChipICN2065RGBVExtendProperty',
);
export interface ChipICN2065RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipICN2065ExtendProperty;
  GreenProperty?: ChipICN2065ExtendProperty;
  BlueProperty?: ChipICN2065ExtendProperty;
  VRedProperty?: ChipICN2065ExtendProperty;
}
export interface ChipICN2065RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipICN2065ExtendPropertyEncoded;
  GreenProperty?: ChipICN2065ExtendPropertyEncoded;
  BlueProperty?: ChipICN2065ExtendPropertyEncoded;
  VRedProperty?: ChipICN2065ExtendPropertyEncoded;
}
export interface ChipICN2065RGBVExtendProperty extends ChipICN2065RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICN2065RGBVExtendProperty';
}
export interface ChipICN2065RGBVExtendPropertyEncoded extends ChipICN2065RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICN2065RGBVExtendProperty';
}
