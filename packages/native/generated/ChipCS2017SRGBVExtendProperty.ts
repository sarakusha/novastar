import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipCS2017SExtendProperty } from './ChipCS2017SExtendProperty'; // import
export const ChipCS2017SRGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCS2017SExtendProperty, // #190
      GreenProperty: ChipCS2017SExtendProperty, // #192
      BlueProperty: ChipCS2017SExtendProperty, // #194
      VRedProperty: ChipCS2017SExtendProperty, // #196
      IsAdvancedMode: common.Bool, // #204
      IsUseNewModule: common.Bool, // #216
      ConfigDataLen: common.Int32, // #218
      FirstDataLen: common.Int32, // #220
      FirstStartIndex: common.Int32, // #222
      FirstRegisterAddr: common.Int32, // #224
    }),
  ],
  'ChipCS2017SRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCS2017SRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCS2017S.decompiled.cs:183
 */
export const ChipCS2017SRGBVExtendProperty = t.intersection(
  [
    ChipCS2017SRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCS2017SRGBVExtendProperty') }),
  ],
  'ChipCS2017SRGBVExtendProperty',
);
export interface ChipCS2017SRGBVExtendProperty extends t.TypeOf<
  typeof ChipCS2017SRGBVExtendProperty
> {
  RedProperty?: ChipCS2017SExtendProperty;
  GreenProperty?: ChipCS2017SExtendProperty;
  BlueProperty?: ChipCS2017SExtendProperty;
  VRedProperty?: ChipCS2017SExtendProperty;
}
