import * as t from 'io-ts';
import * as common from '../lib/common';
import { Chip5253BExtendProperty, Chip5253BExtendPropertyEncoded } from './Chip5253BExtendProperty'; // import
import {
  Chip5152ExtendPropertyBase,
  Chip5152ExtendPropertyBaseEncoded,
} from './Chip5152ExtendProperty';
export const Chip5253BRGBExtendPropetyBase: t.Type<
  Chip5253BRGBExtendPropetyBase,
  Chip5253BRGBExtendPropetyBaseEncoded,
  unknown
> = t.intersection(
  [
    Chip5152ExtendPropertyBase,
    t.type({
      EnableLowImprovement: common.Bool_true, // #46781
      EnShadeTransitOptimize: common.Bool_true, // #46806
      EnGCLKMutiRate: common.Bool_true, // #46832
      RedRegValueConfigThird: common.withDefault(common.UInt16, 49251), // #46845
      GreenRegValueConfigThird: common.withDefault(common.UInt16, 28771), // #46858
      BlueRegValueConfigThird: common.withDefault(common.UInt16, 24675), // #46884
      RedRegValueConfigFour: common.UInt16_61440, // #46897
      GreenRegValueConfigFour: common.UInt16_61440, // #46910
      BlueRegValueConfigFour: common.UInt16_61440, // #46923
      VRedRegValueConfigFour: common.UInt16_61440, // #46936
      RedRegValueConfigFive: common.UInt16_8673, // #46949
      GreenRegValueConfigFive: common.UInt16_8673, // #46962
      BlueRegValueConfigFive: common.UInt16_8673, // #46975
      VRedRegValueConfigFive: common.UInt16_8673, // #46988
      RedRegValueConfigSix: common.UInt16_3822, // #47001
      GreenRegValueConfigSix: common.UInt16_3822, // #47014
      BlueRegValueConfigSix: common.UInt16_3822, // #47027
      VRedRegValueConfigSix: common.UInt16_3822,
    }),
    t.partial({
      RedProperty: Chip5253BExtendProperty, // #46715
      GreenProperty: Chip5253BExtendProperty, // #46717
      BlueProperty: Chip5253BExtendProperty, // #46719
      VRedProperty: Chip5253BExtendProperty, // #46794
      EnDoubleRefresh: common.Bool, // #46819
      FailureLEDElimination: common.Bool, // #46871
      VRedRegValueConfigThird: common.UInt16, // #47040
      RedRegValueConfigSeven: common.UInt16, // #47053
      GreenRegValueConfigSeven: common.UInt16, // #47066
      BlueRegValueConfigSeven: common.UInt16, // #47079
      VRedRegValueConfigSeven: common.UInt16, // #47092
      RedRegValueConfigSpecial: common.UInt16, // #47105
      GreenRegValueConfigSpecial: common.UInt16, // #47118
      BlueRegValueConfigSpecial: common.UInt16, // #47131
      VRedRegValueConfigSpecial: common.UInt16,
    }),
  ],
  'Chip5253BRGBExtendPropetyBase',
);
/**
 * Codec for {@link Chip5253BRGBExtendPropety}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:46713
 */
export const Chip5253BRGBExtendPropety: t.Type<
  Chip5253BRGBExtendPropety,
  Chip5253BRGBExtendPropetyEncoded,
  unknown
> = t.intersection(
  [
    Chip5253BRGBExtendPropetyBase,
    t.partial({ '@_xsi:type': t.literal('Chip5253BRGBExtendPropety') }),
  ],
  'Chip5253BRGBExtendPropety',
);
export interface Chip5253BRGBExtendPropetyBase extends Chip5152ExtendPropertyBase {
  RedProperty?: Chip5253BExtendProperty;
  GreenProperty?: Chip5253BExtendProperty;
  BlueProperty?: Chip5253BExtendProperty;
  VRedProperty?: Chip5253BExtendProperty;
  EnableLowImprovement: boolean;
  EnShadeTransitOptimize: boolean;
  EnDoubleRefresh?: boolean;
  EnGCLKMutiRate: boolean;
  FailureLEDElimination?: boolean;
  RedRegValueConfigThird: number;
  GreenRegValueConfigThird: number;
  BlueRegValueConfigThird: number;
  VRedRegValueConfigThird?: number;
  RedRegValueConfigFour: number;
  GreenRegValueConfigFour: number;
  BlueRegValueConfigFour: number;
  VRedRegValueConfigFour: number;
  RedRegValueConfigFive: number;
  GreenRegValueConfigFive: number;
  BlueRegValueConfigFive: number;
  VRedRegValueConfigFive: number;
  RedRegValueConfigSix: number;
  GreenRegValueConfigSix: number;
  BlueRegValueConfigSix: number;
  VRedRegValueConfigSix: number;
  RedRegValueConfigSeven?: number;
  GreenRegValueConfigSeven?: number;
  BlueRegValueConfigSeven?: number;
  VRedRegValueConfigSeven?: number;
  RedRegValueConfigSpecial?: number;
  GreenRegValueConfigSpecial?: number;
  BlueRegValueConfigSpecial?: number;
  VRedRegValueConfigSpecial?: number;
}
export interface Chip5253BRGBExtendPropetyBaseEncoded extends Chip5152ExtendPropertyBaseEncoded {
  RedProperty?: Chip5253BExtendPropertyEncoded;
  GreenProperty?: Chip5253BExtendPropertyEncoded;
  BlueProperty?: Chip5253BExtendPropertyEncoded;
  VRedProperty?: Chip5253BExtendPropertyEncoded;
  EnableLowImprovement: boolean;
  EnShadeTransitOptimize: boolean;
  EnDoubleRefresh?: boolean;
  EnGCLKMutiRate: boolean;
  FailureLEDElimination?: boolean;
  RedRegValueConfigThird: number;
  GreenRegValueConfigThird: number;
  BlueRegValueConfigThird: number;
  VRedRegValueConfigThird?: number;
  RedRegValueConfigFour: number;
  GreenRegValueConfigFour: number;
  BlueRegValueConfigFour: number;
  VRedRegValueConfigFour: number;
  RedRegValueConfigFive: number;
  GreenRegValueConfigFive: number;
  BlueRegValueConfigFive: number;
  VRedRegValueConfigFive: number;
  RedRegValueConfigSix: number;
  GreenRegValueConfigSix: number;
  BlueRegValueConfigSix: number;
  VRedRegValueConfigSix: number;
  RedRegValueConfigSeven?: number;
  GreenRegValueConfigSeven?: number;
  BlueRegValueConfigSeven?: number;
  VRedRegValueConfigSeven?: number;
  RedRegValueConfigSpecial?: number;
  GreenRegValueConfigSpecial?: number;
  BlueRegValueConfigSpecial?: number;
  VRedRegValueConfigSpecial?: number;
}
export interface Chip5253BRGBExtendPropety extends Chip5253BRGBExtendPropetyBase {
  '@_xsi:type'?: 'Chip5253BRGBExtendPropety';
}
export interface Chip5253BRGBExtendPropetyEncoded extends Chip5253BRGBExtendPropetyBaseEncoded {
  '@_xsi:type'?: 'Chip5253BRGBExtendPropety';
}
