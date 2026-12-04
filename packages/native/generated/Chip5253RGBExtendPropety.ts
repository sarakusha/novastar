import * as t from 'io-ts';
import * as common from '../lib/common';
import { Chip5253ExtendProperty, Chip5253ExtendPropertyEncoded } from './Chip5253ExtendProperty'; // import
import {
  Chip5152ExtendPropertyBase,
  Chip5152ExtendPropertyBaseEncoded,
} from './Chip5152ExtendProperty';
export const Chip5253RGBExtendPropetyBase: t.Type<
  Chip5253RGBExtendPropetyBase,
  Chip5253RGBExtendPropetyBaseEncoded,
  unknown
> = t.intersection(
  [
    Chip5152ExtendPropertyBase,
    t.partial({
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
    }),
  ],
  'Chip5253RGBExtendPropetyBase',
);
/**
 * Codec for {@link Chip5253RGBExtendPropety}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:46236
 */
export const Chip5253RGBExtendPropety: t.Type<
  Chip5253RGBExtendPropety,
  Chip5253RGBExtendPropetyEncoded,
  unknown
> = t.intersection(
  [
    Chip5253RGBExtendPropetyBase,
    t.partial({ '@_xsi:type': t.literal('Chip5253RGBExtendPropety') }),
  ],
  'Chip5253RGBExtendPropety',
);
export interface Chip5253RGBExtendPropetyBase extends Chip5152ExtendPropertyBase {
  RedProperty?: Chip5253ExtendProperty;
  GreenProperty?: Chip5253ExtendProperty;
  BlueProperty?: Chip5253ExtendProperty;
  VRedProperty?: Chip5253ExtendProperty;
  EnableLowImprovement?: boolean;
  EnShadeTransitOptimize?: boolean;
  EnDoubleRefresh?: boolean;
  EnGCLKMutiRate?: boolean;
  FailureLEDElimination?: boolean;
  RedRegValueConfigThird?: number;
  GreenRegValueConfigThird?: number;
  BlueRegValueConfigThird?: number;
  VRedRegValueConfigThird?: number;
  RedRegValueConfigFour?: number;
  GreenRegValueConfigFour?: number;
  BlueRegValueConfigFour?: number;
  VRedRegValueConfigFour?: number;
  RedRegValueConfigFive?: number;
  GreenRegValueConfigFive?: number;
  BlueRegValueConfigFive?: number;
  VRedRegValueConfigFive?: number;
  RedRegValueConfigSix?: number;
  GreenRegValueConfigSix?: number;
  BlueRegValueConfigSix?: number;
  VRedRegValueConfigSix?: number;
  RedRegValueConfigSpecial?: number;
  GreenRegValueConfigSpecial?: number;
  BlueRegValueConfigSpecial?: number;
  VRedRegValueConfigSpecial?: number;
}
export interface Chip5253RGBExtendPropetyBaseEncoded extends Chip5152ExtendPropertyBaseEncoded {
  RedProperty?: Chip5253ExtendPropertyEncoded;
  GreenProperty?: Chip5253ExtendPropertyEncoded;
  BlueProperty?: Chip5253ExtendPropertyEncoded;
  VRedProperty?: Chip5253ExtendPropertyEncoded;
  EnableLowImprovement?: boolean;
  EnShadeTransitOptimize?: boolean;
  EnDoubleRefresh?: boolean;
  EnGCLKMutiRate?: boolean;
  FailureLEDElimination?: boolean;
  RedRegValueConfigThird?: number;
  GreenRegValueConfigThird?: number;
  BlueRegValueConfigThird?: number;
  VRedRegValueConfigThird?: number;
  RedRegValueConfigFour?: number;
  GreenRegValueConfigFour?: number;
  BlueRegValueConfigFour?: number;
  VRedRegValueConfigFour?: number;
  RedRegValueConfigFive?: number;
  GreenRegValueConfigFive?: number;
  BlueRegValueConfigFive?: number;
  VRedRegValueConfigFive?: number;
  RedRegValueConfigSix?: number;
  GreenRegValueConfigSix?: number;
  BlueRegValueConfigSix?: number;
  VRedRegValueConfigSix?: number;
  RedRegValueConfigSpecial?: number;
  GreenRegValueConfigSpecial?: number;
  BlueRegValueConfigSpecial?: number;
  VRedRegValueConfigSpecial?: number;
}
export interface Chip5253RGBExtendPropety extends Chip5253RGBExtendPropetyBase {
  '@_xsi:type'?: 'Chip5253RGBExtendPropety';
}
export interface Chip5253RGBExtendPropetyEncoded extends Chip5253RGBExtendPropetyBaseEncoded {
  '@_xsi:type'?: 'Chip5253RGBExtendPropety';
}
