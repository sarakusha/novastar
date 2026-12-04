import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipMBI5850BCustomExtendProperty } from './ChipMBI5850BCustomExtendProperty'; // import
import {
  ChipMBI5850BExtendProperty,
  ChipMBI5850BExtendPropertyEncoded,
} from './ChipMBI5850BExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5850BRGBVExtendPropertyBase: t.Type<
  ChipMBI5850BRGBVExtendPropertyBase,
  ChipMBI5850BRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_6, // #2638
      IsAdvancedMode: common.Bool_true,
    }),
    t.partial({
      RedProperty: ChipMBI5850BExtendProperty, // #2620
      GreenProperty: ChipMBI5850BExtendProperty, // #2622
      BlueProperty: ChipMBI5850BExtendProperty, // #2624
      VRedProperty: ChipMBI5850BExtendProperty, // #2626
      ChipMBI5850BCustomExtendProperty, // #2628
      IsUseNewModule: common.Bool, // #2636
      ChipLibVersion: common.UInt8, // #2640
      GradualTransitionOptimizationTime: common.UInt8, // #2652
      LineBlanking: common.UInt8, // #2673
      LineOccation: common.UInt8, // #2694
      GrayDepth: common.UInt8, // #2706
      M: common.UInt8, // #2727
      N: common.UInt8, // #2748
      Div: common.UInt8, // #2769
      nDiv: common.UInt8, // #2782
      EnDoubleRefresh: common.Bool, // #2803
      GrayBetter: common.Bool, // #2819
      ScanType: common.UInt8, // #2835
      EnableToRemoveBadPoints: common.Bool, // #2847
      GhostEliminationLevelR: common.UInt8, // #2863
      GhostEliminationLevelG: common.UInt8, // #2875
      GhostEliminationLevelB: common.UInt8, // #2887
      GradualTransitionOptimizationLevelR: common.UInt8, // #2899
      GradualTransitionOptimizationLevelG: common.UInt8, // #2911
      GradualTransitionOptimizationLevelB: common.UInt8, // #2923
      NoGhostElimination1R: common.UInt8, // #2935
      NoGhostElimination1G: common.UInt8, // #2947
      NoGhostElimination1B: common.UInt8, // #2959
      NoGhostElimination2R: common.UInt8, // #2971
      NoGhostElimination2G: common.UInt8, // #2983
      NoGhostElimination2B: common.UInt8, // #2995
      NoGhostElimination3R: common.UInt8, // #3007
      NoGhostElimination3G: common.UInt8, // #3019
      NoGhostElimination3B: common.UInt8, // #3031
      LowAshCompensationR: common.UInt8, // #3043
      LowAshCompensationG: common.UInt8, // #3055
      LowAshCompensationB: common.UInt8, // #3067
      SwapErrorPointR: common.UInt8, // #3079
      SwapErrorPointG: common.UInt8, // #3091
      SwapErrorPointB: common.UInt8, // #3103
      HighContrastInterferenceR: common.Int32, // #3115
      HighContrastInterferenceG: common.Int32, // #3127
      HighContrastInterferenceB: common.Int32, // #3139
      SpecialDataLen: common.Int32, // #3151
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipMBI5850BRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5850BRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5850B.decompiled.cs:2615
 */
export const ChipMBI5850BRGBVExtendProperty: t.Type<
  ChipMBI5850BRGBVExtendProperty,
  ChipMBI5850BRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5850BRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5850BRGBVExtendProperty') }),
  ],
  'ChipMBI5850BRGBVExtendProperty',
);
export interface ChipMBI5850BRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5850BExtendProperty;
  GreenProperty?: ChipMBI5850BExtendProperty;
  BlueProperty?: ChipMBI5850BExtendProperty;
  VRedProperty?: ChipMBI5850BExtendProperty;
  ChipMBI5850BCustomExtendProperty?: ChipMBI5850BCustomExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode: boolean;
  GradualTransitionOptimizationTime?: number;
  LineBlanking?: number;
  LineOccation?: number;
  GrayDepth?: number;
  M?: number;
  N?: number;
  Div?: number;
  nDiv?: number;
  EnDoubleRefresh?: boolean;
  GrayBetter?: boolean;
  ScanType?: number;
  EnableToRemoveBadPoints?: boolean;
  GhostEliminationLevelR?: number;
  GhostEliminationLevelG?: number;
  GhostEliminationLevelB?: number;
  GradualTransitionOptimizationLevelR?: number;
  GradualTransitionOptimizationLevelG?: number;
  GradualTransitionOptimizationLevelB?: number;
  NoGhostElimination1R?: number;
  NoGhostElimination1G?: number;
  NoGhostElimination1B?: number;
  NoGhostElimination2R?: number;
  NoGhostElimination2G?: number;
  NoGhostElimination2B?: number;
  NoGhostElimination3R?: number;
  NoGhostElimination3G?: number;
  NoGhostElimination3B?: number;
  LowAshCompensationR?: number;
  LowAshCompensationG?: number;
  LowAshCompensationB?: number;
  SwapErrorPointR?: number;
  SwapErrorPointG?: number;
  SwapErrorPointB?: number;
  HighContrastInterferenceR?: number;
  HighContrastInterferenceG?: number;
  HighContrastInterferenceB?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipMBI5850BRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5850BExtendPropertyEncoded;
  GreenProperty?: ChipMBI5850BExtendPropertyEncoded;
  BlueProperty?: ChipMBI5850BExtendPropertyEncoded;
  VRedProperty?: ChipMBI5850BExtendPropertyEncoded;
  ChipMBI5850BCustomExtendProperty?: t.OutputOf<typeof ChipMBI5850BCustomExtendProperty>;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode: boolean;
  GradualTransitionOptimizationTime?: number;
  LineBlanking?: number;
  LineOccation?: number;
  GrayDepth?: number;
  M?: number;
  N?: number;
  Div?: number;
  nDiv?: number;
  EnDoubleRefresh?: boolean;
  GrayBetter?: boolean;
  ScanType?: number;
  EnableToRemoveBadPoints?: boolean;
  GhostEliminationLevelR?: number;
  GhostEliminationLevelG?: number;
  GhostEliminationLevelB?: number;
  GradualTransitionOptimizationLevelR?: number;
  GradualTransitionOptimizationLevelG?: number;
  GradualTransitionOptimizationLevelB?: number;
  NoGhostElimination1R?: number;
  NoGhostElimination1G?: number;
  NoGhostElimination1B?: number;
  NoGhostElimination2R?: number;
  NoGhostElimination2G?: number;
  NoGhostElimination2B?: number;
  NoGhostElimination3R?: number;
  NoGhostElimination3G?: number;
  NoGhostElimination3B?: number;
  LowAshCompensationR?: number;
  LowAshCompensationG?: number;
  LowAshCompensationB?: number;
  SwapErrorPointR?: number;
  SwapErrorPointG?: number;
  SwapErrorPointB?: number;
  HighContrastInterferenceR?: number;
  HighContrastInterferenceG?: number;
  HighContrastInterferenceB?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipMBI5850BRGBVExtendProperty extends ChipMBI5850BRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5850BRGBVExtendProperty';
}
export interface ChipMBI5850BRGBVExtendPropertyEncoded extends ChipMBI5850BRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5850BRGBVExtendProperty';
}
