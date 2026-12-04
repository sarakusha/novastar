import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipICND2076RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_12, // #54
      RegisterList: common.XMLArray(common.UInt64, 'ulong'), // #684
      RRemovePointCurrentAmplitude: common.UInt8_2, // #706
      GRemovePointCurrentAmplitude: common.UInt8_16, // #708
      BRemovePointCurrentAmplitude: common.UInt8_16,
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #62
      SpecialDataLen: common.Int32, // #64
      SpecialRegisterAddr: common.UInt32, // #66
      RShadowEliminationLevel: common.UInt8, // #68
      GShadowEliminationLevel: common.UInt8, // #80
      BShadowEliminationLevel: common.UInt8, // #92
      RShadowEliminationTime: common.UInt8, // #104
      GShadowEliminationTime: common.UInt8, // #116
      BShadowEliminationTime: common.UInt8, // #128
      LowAshuniformity: common.UInt8, // #140
      RLowGrayOffset: common.UInt8, // #152
      GLowGrayOffset: common.UInt8, // #164
      BLowGrayOffset: common.UInt8, // #176
      RFirstLineDarkCompsentionTime: common.UInt8, // #188
      GFirstLineDarkCompsentionTime: common.UInt8, // #200
      BFirstLineDarkCompsentionTime: common.UInt8, // #212
      RLowGrayFirstLineDarkCompsention: common.UInt8, // #224
      GLowGrayFirstLineDarkCompsention: common.UInt8, // #236
      BLowGrayFirstLineDarkCompsention: common.UInt8, // #248
      RLowGrayFirstLineDarkCompsentionFineTuning: common.UInt8, // #260
      GLowGrayFirstLineDarkCompsentionFineTuning: common.UInt8, // #272
      BLowGrayFirstLineDarkCompsentionFineTuning: common.UInt8, // #284
      RLowGrayFirstLineDarkCompsentionEn: common.Bool, // #296
      GLowGrayFirstLineDarkCompsentionEn: common.Bool, // #315
      BLowGrayFirstLineDarkCompsentionEn: common.Bool, // #334
      CouplingAdjustEnhacneModeEn: common.Bool, // #353
      CouplingOptimizationOne: common.UInt8, // #372
      RCouplingOptimizationTwoEn: common.Bool, // #384
      GCouplingOptimizationTwoEn: common.Bool, // #396
      BCouplingOptimizationTwoEn: common.Bool, // #408
      RCouplingOptimizationTwo: common.UInt8, // #420
      GCouplingOptimizationTwo: common.UInt8, // #432
      BCouplingOptimizationTwo: common.UInt8, // #444
      RSlowlyOpen: common.UInt8, // #456
      GSlowlyOpen: common.UInt8, // #468
      BSlowlyOpen: common.UInt8, // #480
      RKneePointVoltage: common.UInt8, // #492
      GKneePointVoltage: common.UInt8, // #504
      BKneePointVoltage: common.UInt8, // #516
      RCurrentGain: common.UInt8, // #528
      GCurrentGain: common.UInt8, // #540
      BCurrentGain: common.UInt8, // #552
      RCurrentAmplitude: common.UInt8, // #564
      GCurrentAmplitude: common.UInt8, // #576
      BCurrentAmplitude: common.UInt8, // #588
      IsAdvancedMode: common.Bool, // #600
      GclkNumPerScan: common.UInt8, // #619
      ScanCount: common.UInt8, // #636
      RefNumPerVs: common.UInt8, // #648
      GclkFreqP: common.UInt8, // #660
      GclkFreqM: common.UInt8, // #672
      GclkFreqN: common.UInt8, // #710
      FailureEliminationEn: common.Bool,
    }),
  ],
  'ChipICND2076RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2076RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2076.decompiled.cs:51
 */
export const ChipICND2076RGBVExtendProperty = t.intersection(
  [
    ChipICND2076RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2076RGBVExtendProperty') }),
  ],
  'ChipICND2076RGBVExtendProperty',
);
export interface ChipICND2076RGBVExtendProperty extends t.TypeOf<
  typeof ChipICND2076RGBVExtendProperty
> {}
