import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipIT1505ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RedRegValueConfigFirst: common.UInt16_60543, // #65324
      GreenRegValueConfigFirst: common.UInt16_60543, // #65337
      BlueRegValueConfigFirst: common.UInt16_60543, // #65350
      VRedRegValueConfigFirst: common.UInt16_60543,
    }),
    t.partial({
      IsAdvancedMode: common.Bool, // #65207
      CureentRedGain: common.UInt16, // #65220
      CureentGreenGain: common.UInt16, // #65233
      CureentBlueGain: common.UInt16, // #65246
      RedShortCirult: common.Int32, // #65259
      GreenShortCirult: common.Int32, // #65272
      BlueShortCirult: common.Int32, // #65285
      PowerSavingMode: common.Int32, // #65298
      PWMAlgorithm: common.Int32,
    }),
  ],
  'ChipIT1505ExtendPropertyBase',
);
/**
 * Codec for {@link ChipIT1505ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:65179
 */
export const ChipIT1505ExtendProperty = t.intersection(
  [
    ChipIT1505ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipIT1505ExtendProperty') }),
  ],
  'ChipIT1505ExtendProperty',
);
export interface ChipIT1505ExtendProperty extends t.TypeOf<typeof ChipIT1505ExtendProperty> {}
