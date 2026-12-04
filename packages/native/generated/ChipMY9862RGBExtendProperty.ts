import * as t from 'io-ts';
import {
  ChipMY9862ExtendProperty,
  ChipMY9862ExtendPropertyEncoded,
} from './ChipMY9862ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMY9862RGBExtendPropertyBase: t.Type<
  ChipMY9862RGBExtendPropertyBase,
  ChipMY9862RGBExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipMY9862ExtendProperty, // #56672
      GreenProperty: ChipMY9862ExtendProperty, // #56674
      BlueProperty: ChipMY9862ExtendProperty, // #56676
      VRedProperty: ChipMY9862ExtendProperty, // #56678
    }),
  ],
  'ChipMY9862RGBExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9862RGBExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:56671
 */
export const ChipMY9862RGBExtendProperty: t.Type<
  ChipMY9862RGBExtendProperty,
  ChipMY9862RGBExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMY9862RGBExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMY9862RGBExtendProperty') }),
  ],
  'ChipMY9862RGBExtendProperty',
);
export interface ChipMY9862RGBExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipMY9862ExtendProperty;
  GreenProperty?: ChipMY9862ExtendProperty;
  BlueProperty?: ChipMY9862ExtendProperty;
  VRedProperty?: ChipMY9862ExtendProperty;
}
export interface ChipMY9862RGBExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipMY9862ExtendPropertyEncoded;
  GreenProperty?: ChipMY9862ExtendPropertyEncoded;
  BlueProperty?: ChipMY9862ExtendPropertyEncoded;
  VRedProperty?: ChipMY9862ExtendPropertyEncoded;
}
export interface ChipMY9862RGBExtendProperty extends ChipMY9862RGBExtendPropertyBase {
  '@_xsi:type'?: 'ChipMY9862RGBExtendProperty';
}
export interface ChipMY9862RGBExtendPropertyEncoded extends ChipMY9862RGBExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMY9862RGBExtendProperty';
}
