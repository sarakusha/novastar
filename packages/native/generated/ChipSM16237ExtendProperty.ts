import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipSM16237ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RUnderEliminateGhostOne: common.Int32_5, // #59121
      GUnderEliminateGhostOne: common.Int32_5, // #59134
      BUnderEliminateGhostOne: common.Int32_5, // #59147
      RUnderEliminateGhostTwo: common.Int32_4, // #59160
      GUnderEliminateGhostTwo: common.Int32_4, // #59173
      BUnderEliminateGhostTwo: common.Int32_4, // #59199
      GOffsetCompsation: common.Int32_1, // #59212
      BOffsetCompsation: common.Int32_1, // #59238
      GFirstCompsation: common.Int32_6, // #59251
      BFirstCompsation: common.Int32_6, // #59264
      SwapErrorPoint: common.UInt8_16, // #59277
      RSwapErrorPoint: common.UInt8_31, // #59290
      GSwapErrorPoint: common.UInt8_31, // #59303
      BSwapErrorPoint: common.UInt8_31,
    }),
    t.partial({
      ROffsetCompsation: common.Int32, // #59225
      RFirstCompsation: common.Int32, // #59316
      IsAdvancedMode: common.Bool, // #59329
      RedRegValueConfigFirst: common.UInt16, // #59342
      GreenRegValueConfigFirst: common.UInt16, // #59355
      BlueRegValueConfigFirst: common.UInt16, // #59368
      VRedRegValueConfigFirst: common.UInt16, // #59381
      RedRegValueConfigSecond: common.UInt16, // #59394
      GreenRegValueConfigSecond: common.UInt16, // #59407
      BlueRegValueConfigSecond: common.UInt16, // #59420
      VRedRegValueConfigSecond: common.UInt16,
    }),
  ],
  'ChipSM16237ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16237ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:59069
 */
export const ChipSM16237ExtendProperty = t.intersection(
  [
    ChipSM16237ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16237ExtendProperty') }),
  ],
  'ChipSM16237ExtendProperty',
);
export interface ChipSM16237ExtendProperty extends t.TypeOf<typeof ChipSM16237ExtendProperty> {}
