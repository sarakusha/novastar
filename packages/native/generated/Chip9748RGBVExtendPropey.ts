import * as t from 'io-ts';
import * as common from '../lib/common';
import { Chip9748ExtendProperty, Chip9748ExtendPropertyEncoded } from './Chip9748ExtendProperty'; // import
import {
  Chip5152ExtendPropertyBase,
  Chip5152ExtendPropertyBaseEncoded,
} from './Chip5152ExtendProperty';
export const Chip9748RGBVExtendPropeyBase: t.Type<
  Chip9748RGBVExtendPropeyBase,
  Chip9748RGBVExtendPropeyBaseEncoded,
  unknown
> = t.intersection(
  [
    Chip5152ExtendPropertyBase,
    t.partial({
      RedProperty: Chip9748ExtendProperty, // #57601
      GreenProperty: Chip9748ExtendProperty, // #57603
      BlueProperty: Chip9748ExtendProperty, // #57605
      VRedProperty: Chip9748ExtendProperty, // #57607
      GrayscaleSelect: common.UInt8, // #57629
      DummyGclkEn: common.Bool, // #57642
      RedGain: common.Int32, // #57655
      BlueGain: common.Int32, // #57667
      GreenGain: common.Int32, // #57679
      RedRegValueConfigThird: common.UInt16, // #57691
      GreenRegValueConfigThird: common.UInt16, // #57704
      BlueRegValueConfigThird: common.UInt16, // #57717
      VRedRegValueConfigThird: common.UInt16, // #57730
      RedRegValueConfigSpecial: common.UInt16, // #57743
      GreenRegValueConfigSpecial: common.UInt16, // #57756
      BlueRegValueConfigSpecial: common.UInt16, // #57769
      VRedRegValueConfigSpecial: common.UInt16, // #57782
    }),
  ],
  'Chip9748RGBVExtendPropeyBase',
);
/**
 * Codec for {@link Chip9748RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:57600
 */
export const Chip9748RGBVExtendPropey: t.Type<
  Chip9748RGBVExtendPropey,
  Chip9748RGBVExtendPropeyEncoded,
  unknown
> = t.intersection(
  [
    Chip9748RGBVExtendPropeyBase,
    t.partial({ '@_xsi:type': t.literal('Chip9748RGBVExtendPropey') }),
  ],
  'Chip9748RGBVExtendPropey',
);
export interface Chip9748RGBVExtendPropeyBase extends Chip5152ExtendPropertyBase {
  RedProperty?: Chip9748ExtendProperty;
  GreenProperty?: Chip9748ExtendProperty;
  BlueProperty?: Chip9748ExtendProperty;
  VRedProperty?: Chip9748ExtendProperty;
  GrayscaleSelect?: number;
  DummyGclkEn?: boolean;
  RedGain?: number;
  BlueGain?: number;
  GreenGain?: number;
  RedRegValueConfigThird?: number;
  GreenRegValueConfigThird?: number;
  BlueRegValueConfigThird?: number;
  VRedRegValueConfigThird?: number;
  RedRegValueConfigSpecial?: number;
  GreenRegValueConfigSpecial?: number;
  BlueRegValueConfigSpecial?: number;
  VRedRegValueConfigSpecial?: number;
}
export interface Chip9748RGBVExtendPropeyBaseEncoded extends Chip5152ExtendPropertyBaseEncoded {
  RedProperty?: Chip9748ExtendPropertyEncoded;
  GreenProperty?: Chip9748ExtendPropertyEncoded;
  BlueProperty?: Chip9748ExtendPropertyEncoded;
  VRedProperty?: Chip9748ExtendPropertyEncoded;
  GrayscaleSelect?: number;
  DummyGclkEn?: boolean;
  RedGain?: number;
  BlueGain?: number;
  GreenGain?: number;
  RedRegValueConfigThird?: number;
  GreenRegValueConfigThird?: number;
  BlueRegValueConfigThird?: number;
  VRedRegValueConfigThird?: number;
  RedRegValueConfigSpecial?: number;
  GreenRegValueConfigSpecial?: number;
  BlueRegValueConfigSpecial?: number;
  VRedRegValueConfigSpecial?: number;
}
export interface Chip9748RGBVExtendPropey extends Chip9748RGBVExtendPropeyBase {
  '@_xsi:type'?: 'Chip9748RGBVExtendPropey';
}
export interface Chip9748RGBVExtendPropeyEncoded extends Chip9748RGBVExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'Chip9748RGBVExtendPropey';
}
