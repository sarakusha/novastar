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
      RedProperty: Chip5253ExtendProperty, // #48628
      GreenProperty: Chip5253ExtendProperty, // #48630
      BlueProperty: Chip5253ExtendProperty, // #48632
      VRedProperty: Chip5253ExtendProperty, // #48634
      EnableLowImprovement: common.Bool, // #48686
      EnShadeTransitOptimize: common.Bool, // #48699
      EnDoubleRefresh: common.Bool, // #48711
      EnGCLKMutiRate: common.Bool, // #48724
      FailureLEDElimination: common.Bool, // #48737
      RedRegValueConfigThird: common.UInt16, // #48750
      GreenRegValueConfigThird: common.UInt16, // #48763
      BlueRegValueConfigThird: common.UInt16, // #48776
      VRedRegValueConfigThird: common.UInt16, // #48789
      RedRegValueConfigFour: common.UInt16, // #48802
      GreenRegValueConfigFour: common.UInt16, // #48815
      BlueRegValueConfigFour: common.UInt16, // #48828
      VRedRegValueConfigFour: common.UInt16, // #48841
      RedRegValueConfigFive: common.UInt16, // #48854
      GreenRegValueConfigFive: common.UInt16, // #48867
      BlueRegValueConfigFive: common.UInt16, // #48880
      VRedRegValueConfigFive: common.UInt16, // #48893
      RedRegValueConfigSix: common.UInt16, // #48906
      GreenRegValueConfigSix: common.UInt16, // #48919
      BlueRegValueConfigSix: common.UInt16, // #48932
      VRedRegValueConfigSix: common.UInt16, // #48945
      RedRegValueConfigSpecial: common.UInt16, // #48958
      GreenRegValueConfigSpecial: common.UInt16, // #48971
      BlueRegValueConfigSpecial: common.UInt16, // #48984
      VRedRegValueConfigSpecial: common.UInt16, // #48997
    }),
  ],
  'Chip5253RGBExtendPropetyBase',
);
/**
 * Codec for {@link Chip5253RGBExtendPropety}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:48627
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
