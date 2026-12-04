import * as t from 'io-ts';
import * as common from '../lib/common';
import { Chip5253ExtendProperty } from './Chip5253ExtendProperty'; // import
/**
 * Codec for interface {@link Chip5253RGBExtendPropety}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:46235
 */
export const Chip5253RGBExtendPropety = t.partial(
  {
    RedProperty: Chip5253ExtendProperty, // #46237
    GreenProperty: Chip5253ExtendProperty, // #46239
    BlueProperty: Chip5253ExtendProperty, // #46241
    VRedProperty: Chip5253ExtendProperty, // #46243
    EnableLowImprovement: common.Bool, // #46295
    EnShadeTransitOptimize: common.Bool, // #46308
    EnDoubleRefresh: common.Bool, // #46320
    EnGCLKMutiRate: common.Bool, // #46333
    FailureLEDElimination: common.Bool, // #46346
    RedRegValueConfigThird: common.UInt16, // #46359
    GreenRegValueConfigThird: common.UInt16, // #46372
    BlueRegValueConfigThird: common.UInt16, // #46385
    VRedRegValueConfigThird: common.UInt16, // #46398
    RedRegValueConfigFour: common.UInt16, // #46411
    GreenRegValueConfigFour: common.UInt16, // #46424
    BlueRegValueConfigFour: common.UInt16, // #46437
    VRedRegValueConfigFour: common.UInt16, // #46450
    RedRegValueConfigFive: common.UInt16, // #46463
    GreenRegValueConfigFive: common.UInt16, // #46476
    BlueRegValueConfigFive: common.UInt16, // #46489
    VRedRegValueConfigFive: common.UInt16, // #46502
    RedRegValueConfigSix: common.UInt16, // #46515
    GreenRegValueConfigSix: common.UInt16, // #46528
    BlueRegValueConfigSix: common.UInt16, // #46541
    VRedRegValueConfigSix: common.UInt16, // #46554
    RedRegValueConfigSpecial: common.UInt16, // #46567
    GreenRegValueConfigSpecial: common.UInt16, // #46580
    BlueRegValueConfigSpecial: common.UInt16, // #46593
    VRedRegValueConfigSpecial: common.UInt16, // #46606
  },
  'Chip5253RGBExtendPropety',
);
export interface Chip5253RGBExtendPropety extends t.TypeOf<typeof Chip5253RGBExtendPropety> {
  RedProperty?: Chip5253ExtendProperty;
  GreenProperty?: Chip5253ExtendProperty;
  BlueProperty?: Chip5253ExtendProperty;
  VRedProperty?: Chip5253ExtendProperty;
}
