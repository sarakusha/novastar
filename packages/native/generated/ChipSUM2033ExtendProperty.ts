import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipSUM2033BaseExtendProperty } from './ChipSUM2033BaseExtendProperty'; // import
/**
 * Codec for interface {@link ChipSUM2033ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:64298
 */
export const ChipSUM2033ExtendProperty = t.intersection(
  [
    t.type({
      RedVanishingRating: common.UInt8_15, // #64362
      GreenVanishingRating: common.withDefault(common.UInt8, 13), // #64375
      BlueVanishingRating: common.UInt8_5, // #64388
      VRedVanishingRating: common.UInt8_15, // #64466
      RedRegValueConfigFourth: common.UInt16_7168, // #64479
      GreenRegValueConfigFourth: common.UInt16_7168, // #64492
      BlueRegValueConfigFourth: common.UInt16_7168, // #64505
      VRedRegValueConfigFourth: common.UInt16_7168,
    }),
    t.partial({
      RedProperty: ChipSUM2033BaseExtendProperty, // #64300
      GreenProperty: ChipSUM2033BaseExtendProperty, // #64302
      BlueProperty: ChipSUM2033BaseExtendProperty, // #64304
      VRedProperty: ChipSUM2033BaseExtendProperty, // #64306
      UsingBright: common.Bool, // #64338
      UsingSUM2033Gamma: common.Bool, // #64401
      IsDoubleRate: common.Bool, // #64414
      RedRegValueConfigThird: common.UInt16, // #64427
      GreenRegValueConfigThird: common.UInt16, // #64440
      BlueRegValueConfigThird: common.UInt16, // #64453
      VRedRegValueConfigThird: common.UInt16,
    }),
  ],
  'ChipSUM2033ExtendProperty',
);
export interface ChipSUM2033ExtendProperty extends t.TypeOf<typeof ChipSUM2033ExtendProperty> {
  RedProperty?: ChipSUM2033BaseExtendProperty;
  GreenProperty?: ChipSUM2033BaseExtendProperty;
  BlueProperty?: ChipSUM2033BaseExtendProperty;
  VRedProperty?: ChipSUM2033BaseExtendProperty;
}
