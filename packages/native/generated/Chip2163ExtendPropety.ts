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
      EnhancedModeSwitch: common.Bool_true, // #67938
      RLowAshPitsImprove: common.UInt8_1, // #67951
      GLowAshPitsImprove: common.UInt8_1, // #67964
      BLowAshPitsImprove: common.UInt8_1, // #68029
      RVanishingStrength: common.UInt8_31, // #68042
      GVanishingStrength: common.UInt8_28, // #68055
      BVanishingStrength: common.UInt8_23, // #68068
      RedDN: common.Bool_true, // #68081
      GreenDN: common.Bool_true, // #68094
      BlueDN: common.Bool_true, // #68107
      RdeGhost: common.Bool_true, // #68120
      GdeGhost: common.Bool_true, // #68133
      BdeGhost: common.Bool_true, // #68222
      RHeadDarkLineOpt: common.UInt8_1, // #68234
      GHeadDarkLineOpt: common.UInt8_1, // #68246
      BHeadDarkLineOpt: common.UInt8_1, // #68258
      RFirstLineSlantsDarkOptimization: common.UInt8_1, // #68270
      GFirstLineSlantsDarkOptimization: common.UInt8_1, // #68283
      BFirstLineSlantsDarkOptimization: common.UInt8_1,
    }),
    t.partial({
      EnhancedMode: common.UInt8, // #67900
      RAberrationOptimize: common.Bool, // #67912
      GAberrationOptimize: common.Bool, // #67925
      BAberrationOptimize: common.Bool, // #67977
      FailureLEDElimination: common.Bool, // #67990
      RColorAdjust: common.UInt8, // #68003
      GColorAdjust: common.UInt8, // #68016
      BColorAdjust: common.UInt8, // #68146
      RColorAdjustEn: common.Bool, // #68159
      GColorAdjustEn: common.Bool, // #68172
      BColorAdjustEn: common.Bool, // #68185
      RBlackingEnhance: common.Bool, // #68198
      GBlackingEnhance: common.Bool, // #68210
      BBlackingEnhance: common.Bool, // #68296
      RedRegValueConfigThird: common.UInt16, // #68309
      GreenRegValueConfigThird: common.UInt16, // #68322
      BlueRegValueConfigThird: common.UInt16, // #68335
      VRedRegValueConfigThird: common.UInt16, // #68348
      RedRegValueConfigSpecial: common.UInt16, // #68361
      GreenRegValueConfigSpecial: common.UInt16, // #68374
      BlueRegValueConfigSpecial: common.UInt16, // #68387
      VRedRegValueConfigSpecial: common.UInt16,
    }),
  ],
  'Chip2163ExtendPropetyBase',
);
/**
 * Codec for {@link Chip2163ExtendPropety}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:67805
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
