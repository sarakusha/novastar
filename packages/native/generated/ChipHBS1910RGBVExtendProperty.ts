import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipHBS1910ExtendProperty } from './ChipHBS1910ExtendProperty'; // import
export const ChipHBS1910RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipHBS1910ExtendProperty, // #1170
      GreenProperty: ChipHBS1910ExtendProperty, // #1172
      BlueProperty: ChipHBS1910ExtendProperty, // #1174
      VRedProperty: ChipHBS1910ExtendProperty, // #1176
      IsAdvancedMode: common.Bool, // #1182
      IsUseNewModule: common.Bool, // #1194
      ChipLibVersion: common.UInt8, // #1196
    }),
  ],
  'ChipHBS1910RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipHBS1910RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHBS1910.decompiled.cs:1163
 */
export const ChipHBS1910RGBVExtendProperty = t.intersection(
  [
    ChipHBS1910RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHBS1910RGBVExtendProperty') }),
  ],
  'ChipHBS1910RGBVExtendProperty',
);
export interface ChipHBS1910RGBVExtendProperty extends t.TypeOf<
  typeof ChipHBS1910RGBVExtendProperty
> {
  RedProperty?: ChipHBS1910ExtendProperty;
  GreenProperty?: ChipHBS1910ExtendProperty;
  BlueProperty?: ChipHBS1910ExtendProperty;
  VRedProperty?: ChipHBS1910ExtendProperty;
}
