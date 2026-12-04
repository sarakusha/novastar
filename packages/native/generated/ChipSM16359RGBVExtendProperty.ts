import * as t from 'io-ts';
import {
  ChipSM16359ExtendProperty,
  ChipSM16359ExtendPropertyEncoded,
} from './ChipSM16359ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16359RGBVExtendPropertyBase: t.Type<
  ChipSM16359RGBVExtendPropertyBase,
  ChipSM16359RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipSM16359ExtendProperty, // #66087
      GreenProperty: ChipSM16359ExtendProperty, // #66089
      BlueProperty: ChipSM16359ExtendProperty, // #66091
      VRedProperty: ChipSM16359ExtendProperty, // #66093
    }),
  ],
  'ChipSM16359RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16359RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:66086
 */
export const ChipSM16359RGBVExtendProperty: t.Type<
  ChipSM16359RGBVExtendProperty,
  ChipSM16359RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16359RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16359RGBVExtendProperty') }),
  ],
  'ChipSM16359RGBVExtendProperty',
);
export interface ChipSM16359RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipSM16359ExtendProperty;
  GreenProperty?: ChipSM16359ExtendProperty;
  BlueProperty?: ChipSM16359ExtendProperty;
  VRedProperty?: ChipSM16359ExtendProperty;
}
export interface ChipSM16359RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipSM16359ExtendPropertyEncoded;
  GreenProperty?: ChipSM16359ExtendPropertyEncoded;
  BlueProperty?: ChipSM16359ExtendPropertyEncoded;
  VRedProperty?: ChipSM16359ExtendPropertyEncoded;
}
export interface ChipSM16359RGBVExtendProperty extends ChipSM16359RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16359RGBVExtendProperty';
}
export interface ChipSM16359RGBVExtendPropertyEncoded extends ChipSM16359RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16359RGBVExtendProperty';
}
