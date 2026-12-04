import * as t from 'io-ts';
import * as common from '../lib/common';
import { Chip9748ExtendProperty } from './Chip9748ExtendProperty'; // import
/**
 * Codec for interface {@link Chip9748RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:55208
 */
export const Chip9748RGBVExtendPropey = t.partial(
  {
    RedProperty: Chip9748ExtendProperty, // #55210
    GreenProperty: Chip9748ExtendProperty, // #55212
    BlueProperty: Chip9748ExtendProperty, // #55214
    VRedProperty: Chip9748ExtendProperty, // #55216
    GrayscaleSelect: common.UInt8, // #55238
    DummyGclkEn: common.Bool, // #55251
    RedGain: common.Int32, // #55264
    BlueGain: common.Int32, // #55276
    GreenGain: common.Int32, // #55288
    RedRegValueConfigThird: common.UInt16, // #55300
    GreenRegValueConfigThird: common.UInt16, // #55313
    BlueRegValueConfigThird: common.UInt16, // #55326
    VRedRegValueConfigThird: common.UInt16, // #55339
    RedRegValueConfigSpecial: common.UInt16, // #55352
    GreenRegValueConfigSpecial: common.UInt16, // #55365
    BlueRegValueConfigSpecial: common.UInt16, // #55378
    VRedRegValueConfigSpecial: common.UInt16, // #55391
  },
  'Chip9748RGBVExtendPropey',
);
export interface Chip9748RGBVExtendPropey extends t.TypeOf<typeof Chip9748RGBVExtendPropey> {
  RedProperty?: Chip9748ExtendProperty;
  GreenProperty?: Chip9748ExtendProperty;
  BlueProperty?: Chip9748ExtendProperty;
  VRedProperty?: Chip9748ExtendProperty;
}
