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
      EnableLowImprovement: common.Bool_true, // #49172
      EnShadeTransitOptimize: common.Bool_true, // #49197
      EnGCLKMutiRate: common.Bool_true, // #49223
      RedRegValueConfigThird: common.withDefault(common.UInt16, 49251), // #49236
      GreenRegValueConfigThird: common.withDefault(common.UInt16, 28771), // #49249
      BlueRegValueConfigThird: common.withDefault(common.UInt16, 24675), // #49275
      RedRegValueConfigFour: common.UInt16_61440, // #49288
      GreenRegValueConfigFour: common.UInt16_61440, // #49301
      BlueRegValueConfigFour: common.UInt16_61440, // #49314
      VRedRegValueConfigFour: common.UInt16_61440, // #49327
      RedRegValueConfigFive: common.UInt16_8673, // #49340
      GreenRegValueConfigFive: common.UInt16_8673, // #49353
      BlueRegValueConfigFive: common.UInt16_8673, // #49366
      VRedRegValueConfigFive: common.UInt16_8673, // #49379
      RedRegValueConfigSix: common.UInt16_3822, // #49392
      GreenRegValueConfigSix: common.UInt16_3822, // #49405
      BlueRegValueConfigSix: common.UInt16_3822, // #49418
      VRedRegValueConfigSix: common.UInt16_3822,
    }),
    t.partial({
      RedProperty: Chip5253BExtendProperty, // #49106
      GreenProperty: Chip5253BExtendProperty, // #49108
      BlueProperty: Chip5253BExtendProperty, // #49110
      VRedProperty: Chip5253BExtendProperty, // #49185
      EnDoubleRefresh: common.Bool, // #49210
      FailureLEDElimination: common.Bool, // #49262
      VRedRegValueConfigThird: common.UInt16, // #49431
      RedRegValueConfigSeven: common.UInt16, // #49444
      GreenRegValueConfigSeven: common.UInt16, // #49457
      BlueRegValueConfigSeven: common.UInt16, // #49470
      VRedRegValueConfigSeven: common.UInt16, // #49483
      RedRegValueConfigSpecial: common.UInt16, // #49496
      GreenRegValueConfigSpecial: common.UInt16, // #49509
      BlueRegValueConfigSpecial: common.UInt16, // #49522
      VRedRegValueConfigSpecial: common.UInt16,
    }),
  ],
  'Chip5253BRGBExtendPropetyBase',
);
/**
 * Codec for {@link Chip5253BRGBExtendPropety}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:49105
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
