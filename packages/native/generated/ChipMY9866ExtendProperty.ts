import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipMY9866ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsAdvancedMode: common.Bool, // #45733
      RActionSpeed: common.Int32, // #45746
      GActionSpeed: common.Int32, // #45759
      BActionSpeed: common.Int32, // #45772
      RBlankingFunction: common.Int32, // #45785
      GBlankingFunction: common.Int32, // #45798
      BBlankingFunction: common.Int32, // #45811
      RQuicklyOpenFunction: common.Int32, // #45824
      GQuicklyOpenFunction: common.Int32, // #45837
      BQuicklyOpenFunction: common.Int32, // #45850
      RedRegValueConfigFirst: common.UInt16, // #45863
      GreenRegValueConfigFirst: common.UInt16, // #45876
      BlueRegValueConfigFirst: common.UInt16, // #45889
      VRedRegValueConfigFirst: common.UInt16, // #45902
    }),
  ],
  'ChipMY9866ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9866ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:45703
 */
export const ChipMY9866ExtendProperty = t.intersection(
  [
    ChipMY9866ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMY9866ExtendProperty') }),
  ],
  'ChipMY9866ExtendProperty',
);
export interface ChipMY9866ExtendProperty extends t.TypeOf<typeof ChipMY9866ExtendProperty> {}
