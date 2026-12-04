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
      RedVanishingRating: common.UInt8_15, // #66753
      GreenVanishingRating: common.withDefault(common.UInt8, 13), // #66766
      BlueVanishingRating: common.UInt8_5, // #66779
      VRedVanishingRating: common.UInt8_15, // #66857
      RedRegValueConfigFourth: common.UInt16_7168, // #66870
      GreenRegValueConfigFourth: common.UInt16_7168, // #66883
      BlueRegValueConfigFourth: common.UInt16_7168, // #66896
      VRedRegValueConfigFourth: common.UInt16_7168,
    }),
    t.partial({
      RedProperty: ChipSUM2033BaseExtendProperty, // #66691
      GreenProperty: ChipSUM2033BaseExtendProperty, // #66693
      BlueProperty: ChipSUM2033BaseExtendProperty, // #66695
      VRedProperty: ChipSUM2033BaseExtendProperty, // #66697
      UsingBright: common.Bool, // #66729
      UsingSUM2033Gamma: common.Bool, // #66792
      IsDoubleRate: common.Bool, // #66805
      RedRegValueConfigThird: common.UInt16, // #66818
      GreenRegValueConfigThird: common.UInt16, // #66831
      BlueRegValueConfigThird: common.UInt16, // #66844
      VRedRegValueConfigThird: common.UInt16,
    }),
  ],
  'ChipSUM2033ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSUM2033ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:66690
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
