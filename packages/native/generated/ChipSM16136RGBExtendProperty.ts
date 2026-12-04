import * as t from 'io-ts';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipSM16136ExtendProperty } from './ChipSM16136ExtendProperty'; // import
export const ChipSM16136RGBExtendPropertyBase = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:62806
 */
export const ChipSM16136RGBExtendProperty = t.intersection(
  [
    ChipSM16136RGBExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16136RGBExtendProperty') }),
  ],
  'ChipSM16136RGBExtendProperty',
);
export interface ChipSM16136RGBExtendProperty extends t.TypeOf<
  typeof ChipSM16136RGBExtendProperty
> {
  RedProperty?: ChipSM16136ExtendProperty;
  GreenProperty?: ChipSM16136ExtendProperty;
  BlueProperty?: ChipSM16136ExtendProperty;
  VRedProperty?: ChipSM16136ExtendProperty;
}
