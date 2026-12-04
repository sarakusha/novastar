import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  Chip5152ExtendPropertyBase,
  Chip5152ExtendPropertyBaseEncoded,
} from './Chip5152ExtendProperty';
export const Chip2053ExtendPropetyBase: t.Type<
  Chip2053ExtendPropetyBase,
  Chip2053ExtendPropetyBaseEncoded,
  unknown
> = t.intersection(
  [
    Chip5152ExtendPropertyBase,
    t.type({
      EnhancedModeSwitch: common.Bool_true, // #53905
      RLowAshPitsImprove: common.UInt8_1, // #53918
      GLowAshPitsImprove: common.UInt8_1, // #53931
      BLowAshPitsImprove: common.UInt8_1, // #53957
      RColorAdjust: common.UInt8_15, // #53970
      GColorAdjust: common.UInt8_15, // #53983
      BColorAdjust: common.UInt8_15, // #53996
      RVanishingStrength: common.UInt8_31, // #54009
      GVanishingStrength: common.withDefault(common.UInt8, 25), // #54022
      BVanishingStrength: common.UInt8_23, // #54035
      RdeGhost: common.Bool_true, // #54048
      GdeGhost: common.Bool_true, // #54061
      BdeGhost: common.Bool_true, // #54113
      RBlackingEnhance: common.Bool_true, // #54126
      GBlackingEnhance: common.Bool_true, // #54138
      BBlackingEnhance: common.Bool_true, // #54150
      RHeadDarkLineOpt: common.UInt8_1, // #54162
      GHeadDarkLineOpt: common.UInt8_1, // #54174
      BHeadDarkLineOpt: common.UInt8_1, // #54186
      RFirstLineSlantsDarkOptimization: common.UInt8_1, // #54198
      GFirstLineSlantsDarkOptimization: common.UInt8_1, // #54211
      BFirstLineSlantsDarkOptimization: common.UInt8_1, // #54341
      RRemoveBadPointGain: common.UInt16_1, // #54353
      GRemoveBadPointGain: common.UInt16_1, // #54365
      BRemoveBadPointGain: common.UInt16_1,
    }),
    t.partial({
      EnhancedMode: common.UInt8, // #53867
      RAberrationOptimize: common.Bool, // #53879
      GAberrationOptimize: common.Bool, // #53892
      BAberrationOptimize: common.Bool, // #53944
      FailureLEDElimination: common.Bool, // #54074
      RColorAdjustEn: common.Bool, // #54087
      GColorAdjustEn: common.Bool, // #54100
      BColorAdjustEn: common.Bool, // #54224
      RedRegValueConfigThird: common.UInt16, // #54237
      GreenRegValueConfigThird: common.UInt16, // #54250
      BlueRegValueConfigThird: common.UInt16, // #54263
      VRedRegValueConfigThird: common.UInt16, // #54276
      RedRegValueConfigSpecial: common.UInt16, // #54289
      GreenRegValueConfigSpecial: common.UInt16, // #54302
      BlueRegValueConfigSpecial: common.UInt16, // #54315
      VRedRegValueConfigSpecial: common.UInt16, // #54328
      IsCustomMode: common.Bool, // #54377
      RedRegValueConfigFifth: common.UInt16, // #54389
      GreenRegValueConfigFifth: common.UInt16, // #54402
      BlueRegValueConfigFifth: common.UInt16,
    }),
  ],
  'Chip2053ExtendPropetyBase',
);
/**
 * Codec for {@link Chip2053ExtendPropety}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:53764
 */
export const Chip2053ExtendPropety: t.Type<
  Chip2053ExtendPropety,
  Chip2053ExtendPropetyEncoded,
  unknown
> = t.intersection(
  [Chip2053ExtendPropetyBase, t.partial({ '@_xsi:type': t.literal('Chip2053ExtendPropety') })],
  'Chip2053ExtendPropety',
);
export interface Chip2053ExtendPropetyBase extends Chip5152ExtendPropertyBase {
  EnhancedModeSwitch: boolean;
  EnhancedMode?: number;
  RAberrationOptimize?: boolean;
  GAberrationOptimize?: boolean;
  BAberrationOptimize?: boolean;
  RLowAshPitsImprove: number;
  GLowAshPitsImprove: number;
  BLowAshPitsImprove: number;
  FailureLEDElimination?: boolean;
  RColorAdjust: number;
  GColorAdjust: number;
  BColorAdjust: number;
  RVanishingStrength: number;
  GVanishingStrength: number;
  BVanishingStrength: number;
  RdeGhost: boolean;
  GdeGhost: boolean;
  BdeGhost: boolean;
  RColorAdjustEn?: boolean;
  GColorAdjustEn?: boolean;
  BColorAdjustEn?: boolean;
  RBlackingEnhance: boolean;
  GBlackingEnhance: boolean;
  BBlackingEnhance: boolean;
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
  IsCustomMode?: boolean;
  RRemoveBadPointGain: number;
  GRemoveBadPointGain: number;
  BRemoveBadPointGain: number;
  RedRegValueConfigFifth?: number;
  GreenRegValueConfigFifth?: number;
  BlueRegValueConfigFifth?: number;
}
export interface Chip2053ExtendPropetyBaseEncoded extends Chip5152ExtendPropertyBaseEncoded {
  EnhancedModeSwitch: boolean;
  EnhancedMode?: number;
  RAberrationOptimize?: boolean;
  GAberrationOptimize?: boolean;
  BAberrationOptimize?: boolean;
  RLowAshPitsImprove: number;
  GLowAshPitsImprove: number;
  BLowAshPitsImprove: number;
  FailureLEDElimination?: boolean;
  RColorAdjust: number;
  GColorAdjust: number;
  BColorAdjust: number;
  RVanishingStrength: number;
  GVanishingStrength: number;
  BVanishingStrength: number;
  RdeGhost: boolean;
  GdeGhost: boolean;
  BdeGhost: boolean;
  RColorAdjustEn?: boolean;
  GColorAdjustEn?: boolean;
  BColorAdjustEn?: boolean;
  RBlackingEnhance: boolean;
  GBlackingEnhance: boolean;
  BBlackingEnhance: boolean;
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
  IsCustomMode?: boolean;
  RRemoveBadPointGain: number;
  GRemoveBadPointGain: number;
  BRemoveBadPointGain: number;
  RedRegValueConfigFifth?: number;
  GreenRegValueConfigFifth?: number;
  BlueRegValueConfigFifth?: number;
}
export interface Chip2053ExtendPropety extends Chip2053ExtendPropetyBase {
  '@_xsi:type'?: 'Chip2053ExtendPropety';
}
export interface Chip2053ExtendPropetyEncoded extends Chip2053ExtendPropetyBaseEncoded {
  '@_xsi:type'?: 'Chip2053ExtendPropety';
}
