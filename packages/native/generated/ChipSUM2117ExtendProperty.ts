import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipSUM2117ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      SetDataInput: common.Int32_1,
    }),
    t.partial({
      IsAdvancedMode: common.Bool, // #64853
      RSetVanishingCompensation: common.UInt8, // #64866
      GSetVanishingCompensation: common.UInt8, // #64879
      BSetVanishingCompensation: common.UInt8, // #64892
      RSetVanishing: common.UInt8, // #64905
      GSetVanishing: common.UInt8, // #64918
      BSetVanishing: common.UInt8, // #64931
      InflectionCurrent: common.Int32, // #64944
      SetCurrentPosition: common.Int32, // #64970
      RedRegValueConfigFirst: common.UInt16, // #64983
      GreenRegValueConfigFirst: common.UInt16, // #64996
      BlueRegValueConfigFirst: common.UInt16, // #65009
      VRedRegValueConfigFirst: common.UInt16,
    }),
  ],
  'ChipSUM2117ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSUM2117ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:64823
 */
export const ChipSUM2117ExtendProperty = t.intersection(
  [
    ChipSUM2117ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSUM2117ExtendProperty') }),
  ],
  'ChipSUM2117ExtendProperty',
);
export interface ChipSUM2117ExtendProperty extends t.TypeOf<typeof ChipSUM2117ExtendProperty> {}
