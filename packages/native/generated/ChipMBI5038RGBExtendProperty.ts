import * as t from 'io-ts';
import {
  ChipMBI5038ExtendProperty,
  ChipMBI5038ExtendPropertyEncoded,
} from './ChipMBI5038ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5038RGBExtendPropertyBase: t.Type<
  ChipMBI5038RGBExtendPropertyBase,
  ChipMBI5038RGBExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipMBI5038ExtendProperty, // #56726
      GreenProperty: ChipMBI5038ExtendProperty, // #56728
      BlueProperty: ChipMBI5038ExtendProperty, // #56730
      VRedProperty: ChipMBI5038ExtendProperty, // #56732
    }),
  ],
  'ChipMBI5038RGBExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5038RGBExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:56725
 */
export const ChipMBI5038RGBExtendProperty: t.Type<
  ChipMBI5038RGBExtendProperty,
  ChipMBI5038RGBExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5038RGBExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5038RGBExtendProperty') }),
  ],
  'ChipMBI5038RGBExtendProperty',
);
export interface ChipMBI5038RGBExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipMBI5038ExtendProperty;
  GreenProperty?: ChipMBI5038ExtendProperty;
  BlueProperty?: ChipMBI5038ExtendProperty;
  VRedProperty?: ChipMBI5038ExtendProperty;
}
export interface ChipMBI5038RGBExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipMBI5038ExtendPropertyEncoded;
  GreenProperty?: ChipMBI5038ExtendPropertyEncoded;
  BlueProperty?: ChipMBI5038ExtendPropertyEncoded;
  VRedProperty?: ChipMBI5038ExtendPropertyEncoded;
}
export interface ChipMBI5038RGBExtendProperty extends ChipMBI5038RGBExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5038RGBExtendProperty';
}
export interface ChipMBI5038RGBExtendPropertyEncoded extends ChipMBI5038RGBExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5038RGBExtendProperty';
}
