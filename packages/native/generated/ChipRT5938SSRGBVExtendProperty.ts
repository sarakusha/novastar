import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipRT5938SSExtendProperty } from './ChipRT5938SSExtendProperty'; // import
export const ChipRT5938SSRGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_1,
    }),
    t.partial({
      RedProperty: ChipRT5938SSExtendProperty, // #4816
      GreenProperty: ChipRT5938SSExtendProperty, // #4818
      BlueProperty: ChipRT5938SSExtendProperty, // #4820
      VRedProperty: ChipRT5938SSExtendProperty, // #4822
      IsUseNewModule: common.Bool, // #4828
      IsAdvancedMode: common.Bool, // #4830
      SpecialDataLen: common.Int32, // #4842
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipRT5938SSRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipRT5938SSRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipRT5938SS.decompiled.cs:4811
 */
export const ChipRT5938SSRGBVExtendProperty = t.intersection(
  [
    ChipRT5938SSRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipRT5938SSRGBVExtendProperty') }),
  ],
  'ChipRT5938SSRGBVExtendProperty',
);
export interface ChipRT5938SSRGBVExtendProperty extends t.TypeOf<
  typeof ChipRT5938SSRGBVExtendProperty
> {
  RedProperty?: ChipRT5938SSExtendProperty;
  GreenProperty?: ChipRT5938SSExtendProperty;
  BlueProperty?: ChipRT5938SSExtendProperty;
  VRedProperty?: ChipRT5938SSExtendProperty;
}
