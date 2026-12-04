import * as t from 'io-ts';
import {
  ChipSM16136ExtendProperty,
  ChipSM16136ExtendPropertyEncoded,
} from './ChipSM16136ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16136RGBExtendPropertyBase: t.Type<
  ChipSM16136RGBExtendPropertyBase,
  ChipSM16136RGBExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipSM16136ExtendProperty, // #62808
      GreenProperty: ChipSM16136ExtendProperty, // #62810
      BlueProperty: ChipSM16136ExtendProperty, // #62812
      VRedProperty: ChipSM16136ExtendProperty, // #62814
    }),
  ],
  'ChipSM16136RGBExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16136RGBExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:62807
 */
export const ChipSM16136RGBExtendProperty: t.Type<
  ChipSM16136RGBExtendProperty,
  ChipSM16136RGBExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16136RGBExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16136RGBExtendProperty') }),
  ],
  'ChipSM16136RGBExtendProperty',
);
export interface ChipSM16136RGBExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipSM16136ExtendProperty;
  GreenProperty?: ChipSM16136ExtendProperty;
  BlueProperty?: ChipSM16136ExtendProperty;
  VRedProperty?: ChipSM16136ExtendProperty;
}
export interface ChipSM16136RGBExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipSM16136ExtendPropertyEncoded;
  GreenProperty?: ChipSM16136ExtendPropertyEncoded;
  BlueProperty?: ChipSM16136ExtendPropertyEncoded;
  VRedProperty?: ChipSM16136ExtendPropertyEncoded;
}
export interface ChipSM16136RGBExtendProperty extends ChipSM16136RGBExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16136RGBExtendProperty';
}
export interface ChipSM16136RGBExtendPropertyEncoded extends ChipSM16136RGBExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16136RGBExtendProperty';
}
