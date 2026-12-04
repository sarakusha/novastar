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
      EnhancedModeSwitch: common.Bool_true, // #56296
      RLowAshPitsImprove: common.UInt8_1, // #56309
      GLowAshPitsImprove: common.UInt8_1, // #56322
      BLowAshPitsImprove: common.UInt8_1, // #56348
      RColorAdjust: common.UInt8_15, // #56361
      GColorAdjust: common.UInt8_15, // #56374
      BColorAdjust: common.UInt8_15, // #56387
      RVanishingStrength: common.UInt8_31, // #56400
      GVanishingStrength: common.withDefault(common.UInt8, 25), // #56413
      BVanishingStrength: common.UInt8_23, // #56426
      RdeGhost: common.Bool_true, // #56439
      GdeGhost: common.Bool_true, // #56452
      BdeGhost: common.Bool_true, // #56504
      RBlackingEnhance: common.Bool_true, // #56517
      GBlackingEnhance: common.Bool_true, // #56529
      BBlackingEnhance: common.Bool_true, // #56541
      RHeadDarkLineOpt: common.UInt8_1, // #56553
      GHeadDarkLineOpt: common.UInt8_1, // #56565
      BHeadDarkLineOpt: common.UInt8_1, // #56577
      RFirstLineSlantsDarkOptimization: common.UInt8_1, // #56589
      GFirstLineSlantsDarkOptimization: common.UInt8_1, // #56602
      BFirstLineSlantsDarkOptimization: common.UInt8_1, // #56732
      RRemoveBadPointGain: common.UInt16_1, // #56744
      GRemoveBadPointGain: common.UInt16_1, // #56756
      BRemoveBadPointGain: common.UInt16_1,
    }),
    t.partial({
      EnhancedMode: common.UInt8, // #56258
      RAberrationOptimize: common.Bool, // #56270
      GAberrationOptimize: common.Bool, // #56283
      BAberrationOptimize: common.Bool, // #56335
      FailureLEDElimination: common.Bool, // #56465
      RColorAdjustEn: common.Bool, // #56478
      GColorAdjustEn: common.Bool, // #56491
      BColorAdjustEn: common.Bool, // #56615
      RedRegValueConfigThird: common.UInt16, // #56628
      GreenRegValueConfigThird: common.UInt16, // #56641
      BlueRegValueConfigThird: common.UInt16, // #56654
      VRedRegValueConfigThird: common.UInt16, // #56667
      RedRegValueConfigSpecial: common.UInt16, // #56680
      GreenRegValueConfigSpecial: common.UInt16, // #56693
      BlueRegValueConfigSpecial: common.UInt16, // #56706
      VRedRegValueConfigSpecial: common.UInt16, // #56719
      IsCustomMode: common.Bool, // #56768
      RedRegValueConfigFifth: common.UInt16, // #56780
      GreenRegValueConfigFifth: common.UInt16, // #56793
      BlueRegValueConfigFifth: common.UInt16,
    }),
  ],
  'Chip2053ExtendPropetyBase',
);
/**
 * Codec for {@link Chip2053ExtendPropety}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:56155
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
