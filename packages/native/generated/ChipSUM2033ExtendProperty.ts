import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipSUM2033BaseExtendProperty,
  ChipSUM2033BaseExtendPropertyEncoded,
} from './ChipSUM2033BaseExtendProperty'; // import
import {
  Chip5152ExtendPropertyBase,
  Chip5152ExtendPropertyBaseEncoded,
} from './Chip5152ExtendProperty';
export const ChipSUM2033ExtendPropertyBase: t.Type<
  ChipSUM2033ExtendPropertyBase,
  ChipSUM2033ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    Chip5152ExtendPropertyBase,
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
  'ChipSUM2033ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSUM2033ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:64299
 */
export const ChipSUM2033ExtendProperty: t.Type<
  ChipSUM2033ExtendProperty,
  ChipSUM2033ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSUM2033ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSUM2033ExtendProperty') }),
  ],
  'ChipSUM2033ExtendProperty',
);
export interface ChipSUM2033ExtendPropertyBase extends Chip5152ExtendPropertyBase {
  RedProperty?: ChipSUM2033BaseExtendProperty;
  GreenProperty?: ChipSUM2033BaseExtendProperty;
  BlueProperty?: ChipSUM2033BaseExtendProperty;
  VRedProperty?: ChipSUM2033BaseExtendProperty;
  UsingBright?: boolean;
  UsingSUM2033Gamma?: boolean;
  RedVanishingRating: number;
  GreenVanishingRating: number;
  BlueVanishingRating: number;
  VRedVanishingRating: number;
  IsDoubleRate?: boolean;
  RedRegValueConfigThird?: number;
  GreenRegValueConfigThird?: number;
  BlueRegValueConfigThird?: number;
  VRedRegValueConfigThird?: number;
  RedRegValueConfigFourth: number;
  GreenRegValueConfigFourth: number;
  BlueRegValueConfigFourth: number;
  VRedRegValueConfigFourth: number;
}
export interface ChipSUM2033ExtendPropertyBaseEncoded extends Chip5152ExtendPropertyBaseEncoded {
  RedProperty?: ChipSUM2033BaseExtendPropertyEncoded;
  GreenProperty?: ChipSUM2033BaseExtendPropertyEncoded;
  BlueProperty?: ChipSUM2033BaseExtendPropertyEncoded;
  VRedProperty?: ChipSUM2033BaseExtendPropertyEncoded;
  UsingBright?: boolean;
  UsingSUM2033Gamma?: boolean;
  RedVanishingRating: number;
  GreenVanishingRating: number;
  BlueVanishingRating: number;
  VRedVanishingRating: number;
  IsDoubleRate?: boolean;
  RedRegValueConfigThird?: number;
  GreenRegValueConfigThird?: number;
  BlueRegValueConfigThird?: number;
  VRedRegValueConfigThird?: number;
  RedRegValueConfigFourth: number;
  GreenRegValueConfigFourth: number;
  BlueRegValueConfigFourth: number;
  VRedRegValueConfigFourth: number;
}
export interface ChipSUM2033ExtendProperty extends ChipSUM2033ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSUM2033ExtendProperty';
}
export interface ChipSUM2033ExtendPropertyEncoded extends ChipSUM2033ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSUM2033ExtendProperty';
}
