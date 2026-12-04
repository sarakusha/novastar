import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipSM16227ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RUnderEliminateGhostOne: common.Int32, // #58807
      GUnderEliminateGhostOne: common.Int32, // #58820
      BUnderEliminateGhostOne: common.Int32, // #58833
      RUnderEliminateGhostTwo: common.Int32, // #58846
      GUnderEliminateGhostTwo: common.Int32, // #58859
      BUnderEliminateGhostTwo: common.Int32, // #58872
      ROffsetCompsation: common.Int32, // #58885
      GOffsetCompsation: common.Int32, // #58898
      BOffsetCompsation: common.Int32, // #58911
      RFirstCompsation: common.Int32, // #58924
      GFirstCompsation: common.Int32, // #58937
      BFirstCompsation: common.Int32, // #58950
      IsAdvancedMode: common.Bool, // #58963
      RedRegValueConfigFirst: common.UInt16, // #58976
      GreenRegValueConfigFirst: common.UInt16, // #58989
      BlueRegValueConfigFirst: common.UInt16, // #59002
      VRedRegValueConfigFirst: common.UInt16, // #59015
    }),
  ],
  'ChipSM16227ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16227ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:58771
 */
export const ChipSM16227ExtendProperty = t.intersection(
  [
    ChipSM16227ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16227ExtendProperty') }),
  ],
  'ChipSM16227ExtendProperty',
);
export interface ChipSM16227ExtendProperty extends t.TypeOf<typeof ChipSM16227ExtendProperty> {}
