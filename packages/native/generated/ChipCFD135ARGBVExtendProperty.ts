import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipCFD135AExtendProperty } from './ChipCFD135AExtendProperty'; // import
export const ChipCFD135ARGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD135AExtendProperty, // #2331
      GreenProperty: ChipCFD135AExtendProperty, // #2333
      BlueProperty: ChipCFD135AExtendProperty, // #2335
      VRedProperty: ChipCFD135AExtendProperty, // #2337
      IsAdvancedMode: common.Bool, // #2341
      IsUseNewModule: common.Bool, // #2353
      ChipLibVersion: common.UInt8, // #2355
      FirstDataLen: common.Int32, // #2357
      FirstStartIndex: common.Int32, // #2359
      FirstRegisterAddr: common.Int32, // #2361
    }),
  ],
  'ChipCFD135ARGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD135ARGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD135A.decompiled.cs:2326
 */
export const ChipCFD135ARGBVExtendProperty = t.intersection(
  [
    ChipCFD135ARGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD135ARGBVExtendProperty') }),
  ],
  'ChipCFD135ARGBVExtendProperty',
);
export interface ChipCFD135ARGBVExtendProperty extends t.TypeOf<
  typeof ChipCFD135ARGBVExtendProperty
> {
  RedProperty?: ChipCFD135AExtendProperty;
  GreenProperty?: ChipCFD135AExtendProperty;
  BlueProperty?: ChipCFD135AExtendProperty;
  VRedProperty?: ChipCFD135AExtendProperty;
}
