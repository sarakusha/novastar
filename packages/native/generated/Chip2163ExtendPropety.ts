import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link Chip2163ExtendPropety}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:65413
 */
export const Chip2163ExtendPropety = t.intersection(
  [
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
  'Chip2163ExtendPropety',
);
export interface Chip2163ExtendPropety extends t.TypeOf<typeof Chip2163ExtendPropety> {}
