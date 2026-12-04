import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link ScanCorrectionParams}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:77639
 */
export const ScanCorrectionParams = t.intersection(
  [
    t.type({
      IsNoCorrectionThresholdEable: common.Bool_true, // #77650
      RedNoCorrectionAttenuation: common.UInt16_2048, // #77652
      GreenNoCorrectionAttenuation: common.UInt16_2048, // #77654
      BlueNoCorrectionAttenuation: common.UInt16_2048, // #77656
      VirRedNoCorrectionAttenuation: common.UInt16_2048, // #77668
      CorrectionThresholdGamma_high_R: common.UInt16_1, // #77670
      CorrectionThresholdGamma_high_G: common.UInt16_1, // #77672
      CorrectionThresholdGamma_high_B: common.UInt16_1, // #77674
      CorrectionThresholdGamma_high_VR: common.UInt16_1, // #77676
      CorrectionCommCoef_R: common.UInt16_1, // #77678
      CorrectionCommCoef_G: common.UInt16_1, // #77680
      CorrectionCommCoef_B: common.UInt16_1, // #77682
      CorrectionCommCoef_VR: common.UInt16_1, // #77686
      CorrectionPaintUpGamma_R: common.Int32_89, // #77688
      CorrectionPaintUpGamma_G: common.Int32_89, // #77690
      CorrectionPaintUpGamma_B: common.Int32_89, // #77692
      CorrectionPaintDownGamma_R: common.Int32_13, // #77694
      CorrectionPaintDownGamma_G: common.Int32_13, // #77696
      CorrectionPaintDownGamma_B: common.Int32_13,
    }),
    t.partial({
      RedNoCorrectionThreshold: common.UInt16, // #77644
      GreenNoCorrectionThreshold: common.UInt16, // #77646
      BlueNoCorrectionThreshold: common.UInt16, // #77648
      VirRedNoCorrectionThreshold: common.UInt16, // #77658
      CorrectionThresholdStateNew: common.Bool, // #77660
      CorrectionThresholdGamma_low_R: common.UInt16, // #77662
      CorrectionThresholdGamma_low_G: common.UInt16, // #77664
      CorrectionThresholdGamma_low_B: common.UInt16, // #77666
      CorrectionThresholdGamma_low_VR: common.UInt16, // #77684
      CorrectionPaintEnable: common.Bool,
    }),
  ],
  'ScanCorrectionParams',
);
export interface ScanCorrectionParams extends t.TypeOf<typeof ScanCorrectionParams> {}
