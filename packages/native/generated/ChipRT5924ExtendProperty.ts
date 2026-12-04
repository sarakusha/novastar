import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipRT5924ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RLowAshRange: common.UInt8_4, // #63508
      GLowAshRange: common.UInt8_4, // #63520
      BLowAshRange: common.UInt8_4, // #63532
      VRLowAshRange: common.UInt8_4, // #63544
      RPrechargeFun: common.Bool_true, // #63556
      GPrechargeFun: common.Bool_true, // #63568
      BPrechargeFun: common.Bool_true, // #63580
      VRPrechargeFun: common.Bool_true,
    }),
    t.partial({}),
  ],
  'ChipRT5924ExtendPropertyBase',
);
/**
 * Codec for {@link ChipRT5924ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:63490
 */
export const ChipRT5924ExtendProperty = t.intersection(
  [
    ChipRT5924ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipRT5924ExtendProperty') }),
  ],
  'ChipRT5924ExtendProperty',
);
export interface ChipRT5924ExtendProperty extends t.TypeOf<typeof ChipRT5924ExtendProperty> {}
