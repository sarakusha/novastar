import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  Chip5152ExtendPropertyBase,
  Chip5152ExtendPropertyBaseEncoded,
} from './Chip5152ExtendProperty';
export const Chip2163ExtendPropetyBase: t.Type<
  Chip2163ExtendPropetyBase,
  Chip2163ExtendPropetyBaseEncoded,
  unknown
> = t.intersection(
  [
    Chip5152ExtendPropertyBase,
    t.type({
      EnhancedModeSwitch: common.Bool_true, // #65547
      RLowAshPitsImprove: common.UInt8_1, // #65560
      GLowAshPitsImprove: common.UInt8_1, // #65573
      BLowAshPitsImprove: common.UInt8_1, // #65638
      RVanishingStrength: common.UInt8_31, // #65651
      GVanishingStrength: common.UInt8_28, // #65664
      BVanishingStrength: common.UInt8_23, // #65677
      RedDN: common.Bool_true, // #65690
      GreenDN: common.Bool_true, // #65703
      BlueDN: common.Bool_true, // #65716
      RdeGhost: common.Bool_true, // #65729
      GdeGhost: common.Bool_true, // #65742
      BdeGhost: common.Bool_true, // #65831
      RHeadDarkLineOpt: common.UInt8_1, // #65843
      GHeadDarkLineOpt: common.UInt8_1, // #65855
      BHeadDarkLineOpt: common.UInt8_1, // #65867
      RFirstLineSlantsDarkOptimization: common.UInt8_1, // #65879
      GFirstLineSlantsDarkOptimization: common.UInt8_1, // #65892
      BFirstLineSlantsDarkOptimization: common.UInt8_1,
    }),
    t.partial({
      EnhancedMode: common.UInt8, // #65509
      RAberrationOptimize: common.Bool, // #65521
      GAberrationOptimize: common.Bool, // #65534
      BAberrationOptimize: common.Bool, // #65586
      FailureLEDElimination: common.Bool, // #65599
      RColorAdjust: common.UInt8, // #65612
      GColorAdjust: common.UInt8, // #65625
      BColorAdjust: common.UInt8, // #65755
      RColorAdjustEn: common.Bool, // #65768
      GColorAdjustEn: common.Bool, // #65781
      BColorAdjustEn: common.Bool, // #65794
      RBlackingEnhance: common.Bool, // #65807
      GBlackingEnhance: common.Bool, // #65819
      BBlackingEnhance: common.Bool, // #65905
      RedRegValueConfigThird: common.UInt16, // #65918
      GreenRegValueConfigThird: common.UInt16, // #65931
      BlueRegValueConfigThird: common.UInt16, // #65944
      VRedRegValueConfigThird: common.UInt16, // #65957
      RedRegValueConfigSpecial: common.UInt16, // #65970
      GreenRegValueConfigSpecial: common.UInt16, // #65983
      BlueRegValueConfigSpecial: common.UInt16, // #65996
      VRedRegValueConfigSpecial: common.UInt16,
    }),
  ],
  'Chip2163ExtendPropetyBase',
);
/**
 * Codec for {@link Chip2163ExtendPropety}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:65414
 */
export const Chip2163ExtendPropety: t.Type<
  Chip2163ExtendPropety,
  Chip2163ExtendPropetyEncoded,
  unknown
> = t.intersection(
  [Chip2163ExtendPropetyBase, t.partial({ '@_xsi:type': t.literal('Chip2163ExtendPropety') })],
  'Chip2163ExtendPropety',
);
export interface Chip2163ExtendPropetyBase extends Chip5152ExtendPropertyBase {
  EnhancedModeSwitch: boolean;
  EnhancedMode?: number;
  RAberrationOptimize?: boolean;
  GAberrationOptimize?: boolean;
  BAberrationOptimize?: boolean;
  RLowAshPitsImprove: number;
  GLowAshPitsImprove: number;
  BLowAshPitsImprove: number;
  FailureLEDElimination?: boolean;
  RColorAdjust?: number;
  GColorAdjust?: number;
  BColorAdjust?: number;
  RVanishingStrength: number;
  GVanishingStrength: number;
  BVanishingStrength: number;
  RedDN: boolean;
  GreenDN: boolean;
  BlueDN: boolean;
  RdeGhost: boolean;
  GdeGhost: boolean;
  BdeGhost: boolean;
  RColorAdjustEn?: boolean;
  GColorAdjustEn?: boolean;
  BColorAdjustEn?: boolean;
  RBlackingEnhance?: boolean;
  GBlackingEnhance?: boolean;
  BBlackingEnhance?: boolean;
  RHeadDarkLineOpt: number;
  GHeadDarkLineOpt: number;
  BHeadDarkLineOpt: number;
  RFirstLineSlantsDarkOptimization: number;
  GFirstLineSlantsDarkOptimization: number;
  BFirstLineSlantsDarkOptimization: number;
  RedRegValueConfigThird?: number;
  GreenRegValueConfigThird?: number;
  BlueRegValueConfigThird?: number;
  VRedRegValueConfigThird?: number;
  RedRegValueConfigSpecial?: number;
  GreenRegValueConfigSpecial?: number;
  BlueRegValueConfigSpecial?: number;
  VRedRegValueConfigSpecial?: number;
}
export interface Chip2163ExtendPropetyBaseEncoded extends Chip5152ExtendPropertyBaseEncoded {
  EnhancedModeSwitch: boolean;
  EnhancedMode?: number;
  RAberrationOptimize?: boolean;
  GAberrationOptimize?: boolean;
  BAberrationOptimize?: boolean;
  RLowAshPitsImprove: number;
  GLowAshPitsImprove: number;
  BLowAshPitsImprove: number;
  FailureLEDElimination?: boolean;
  RColorAdjust?: number;
  GColorAdjust?: number;
  BColorAdjust?: number;
  RVanishingStrength: number;
  GVanishingStrength: number;
  BVanishingStrength: number;
  RedDN: boolean;
  GreenDN: boolean;
  BlueDN: boolean;
  RdeGhost: boolean;
  GdeGhost: boolean;
  BdeGhost: boolean;
  RColorAdjustEn?: boolean;
  GColorAdjustEn?: boolean;
  BColorAdjustEn?: boolean;
  RBlackingEnhance?: boolean;
  GBlackingEnhance?: boolean;
  BBlackingEnhance?: boolean;
  RHeadDarkLineOpt: number;
  GHeadDarkLineOpt: number;
  BHeadDarkLineOpt: number;
  RFirstLineSlantsDarkOptimization: number;
  GFirstLineSlantsDarkOptimization: number;
  BFirstLineSlantsDarkOptimization: number;
  RedRegValueConfigThird?: number;
  GreenRegValueConfigThird?: number;
  BlueRegValueConfigThird?: number;
  VRedRegValueConfigThird?: number;
  RedRegValueConfigSpecial?: number;
  GreenRegValueConfigSpecial?: number;
  BlueRegValueConfigSpecial?: number;
  VRedRegValueConfigSpecial?: number;
}
export interface Chip2163ExtendPropety extends Chip2163ExtendPropetyBase {
  '@_xsi:type'?: 'Chip2163ExtendPropety';
}
export interface Chip2163ExtendPropetyEncoded extends Chip2163ExtendPropetyBaseEncoded {
  '@_xsi:type'?: 'Chip2163ExtendPropety';
}
