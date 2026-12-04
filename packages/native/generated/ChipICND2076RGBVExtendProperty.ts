import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2076RGBVExtendPropertyBase: t.Type<
  ChipICND2076RGBVExtendPropertyBase,
  ChipICND2076RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_12, // #47
      RegisterList: common.XMLArray(common.UInt64, 'ulong'), // #677
      RRemovePointCurrentAmplitude: common.UInt8_2, // #699
      GRemovePointCurrentAmplitude: common.UInt8_16, // #701
      BRemovePointCurrentAmplitude: common.UInt8_16,
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #55
      SpecialDataLen: common.Int32, // #57
      SpecialRegisterAddr: common.UInt32, // #59
      RShadowEliminationLevel: common.UInt8, // #61
      GShadowEliminationLevel: common.UInt8, // #73
      BShadowEliminationLevel: common.UInt8, // #85
      RShadowEliminationTime: common.UInt8, // #97
      GShadowEliminationTime: common.UInt8, // #109
      BShadowEliminationTime: common.UInt8, // #121
      LowAshuniformity: common.UInt8, // #133
      RLowGrayOffset: common.UInt8, // #145
      GLowGrayOffset: common.UInt8, // #157
      BLowGrayOffset: common.UInt8, // #169
      RFirstLineDarkCompsentionTime: common.UInt8, // #181
      GFirstLineDarkCompsentionTime: common.UInt8, // #193
      BFirstLineDarkCompsentionTime: common.UInt8, // #205
      RLowGrayFirstLineDarkCompsention: common.UInt8, // #217
      GLowGrayFirstLineDarkCompsention: common.UInt8, // #229
      BLowGrayFirstLineDarkCompsention: common.UInt8, // #241
      RLowGrayFirstLineDarkCompsentionFineTuning: common.UInt8, // #253
      GLowGrayFirstLineDarkCompsentionFineTuning: common.UInt8, // #265
      BLowGrayFirstLineDarkCompsentionFineTuning: common.UInt8, // #277
      RLowGrayFirstLineDarkCompsentionEn: common.Bool, // #289
      GLowGrayFirstLineDarkCompsentionEn: common.Bool, // #308
      BLowGrayFirstLineDarkCompsentionEn: common.Bool, // #327
      CouplingAdjustEnhacneModeEn: common.Bool, // #346
      CouplingOptimizationOne: common.UInt8, // #365
      RCouplingOptimizationTwoEn: common.Bool, // #377
      GCouplingOptimizationTwoEn: common.Bool, // #389
      BCouplingOptimizationTwoEn: common.Bool, // #401
      RCouplingOptimizationTwo: common.UInt8, // #413
      GCouplingOptimizationTwo: common.UInt8, // #425
      BCouplingOptimizationTwo: common.UInt8, // #437
      RSlowlyOpen: common.UInt8, // #449
      GSlowlyOpen: common.UInt8, // #461
      BSlowlyOpen: common.UInt8, // #473
      RKneePointVoltage: common.UInt8, // #485
      GKneePointVoltage: common.UInt8, // #497
      BKneePointVoltage: common.UInt8, // #509
      RCurrentGain: common.UInt8, // #521
      GCurrentGain: common.UInt8, // #533
      BCurrentGain: common.UInt8, // #545
      RCurrentAmplitude: common.UInt8, // #557
      GCurrentAmplitude: common.UInt8, // #569
      BCurrentAmplitude: common.UInt8, // #581
      IsAdvancedMode: common.Bool, // #593
      GclkNumPerScan: common.UInt8, // #612
      ScanCount: common.UInt8, // #629
      RefNumPerVs: common.UInt8, // #641
      GclkFreqP: common.UInt8, // #653
      GclkFreqM: common.UInt8, // #665
      GclkFreqN: common.UInt8, // #703
      FailureEliminationEn: common.Bool,
    }),
  ],
  'ChipICND2076RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2076RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2076.decompiled.cs:46
 */
export const ChipICND2076RGBVExtendProperty: t.Type<
  ChipICND2076RGBVExtendProperty,
  ChipICND2076RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2076RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2076RGBVExtendProperty') }),
  ],
  'ChipICND2076RGBVExtendProperty',
);
export interface ChipICND2076RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterList: bigint[];
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  RShadowEliminationLevel?: number;
  GShadowEliminationLevel?: number;
  BShadowEliminationLevel?: number;
  RShadowEliminationTime?: number;
  GShadowEliminationTime?: number;
  BShadowEliminationTime?: number;
  LowAshuniformity?: number;
  RLowGrayOffset?: number;
  GLowGrayOffset?: number;
  BLowGrayOffset?: number;
  RFirstLineDarkCompsentionTime?: number;
  GFirstLineDarkCompsentionTime?: number;
  BFirstLineDarkCompsentionTime?: number;
  RLowGrayFirstLineDarkCompsention?: number;
  GLowGrayFirstLineDarkCompsention?: number;
  BLowGrayFirstLineDarkCompsention?: number;
  RLowGrayFirstLineDarkCompsentionFineTuning?: number;
  GLowGrayFirstLineDarkCompsentionFineTuning?: number;
  BLowGrayFirstLineDarkCompsentionFineTuning?: number;
  RLowGrayFirstLineDarkCompsentionEn?: boolean;
  GLowGrayFirstLineDarkCompsentionEn?: boolean;
  BLowGrayFirstLineDarkCompsentionEn?: boolean;
  CouplingAdjustEnhacneModeEn?: boolean;
  CouplingOptimizationOne?: number;
  RCouplingOptimizationTwoEn?: boolean;
  GCouplingOptimizationTwoEn?: boolean;
  BCouplingOptimizationTwoEn?: boolean;
  RCouplingOptimizationTwo?: number;
  GCouplingOptimizationTwo?: number;
  BCouplingOptimizationTwo?: number;
  RSlowlyOpen?: number;
  GSlowlyOpen?: number;
  BSlowlyOpen?: number;
  RKneePointVoltage?: number;
  GKneePointVoltage?: number;
  BKneePointVoltage?: number;
  RCurrentGain?: number;
  GCurrentGain?: number;
  BCurrentGain?: number;
  RCurrentAmplitude?: number;
  GCurrentAmplitude?: number;
  BCurrentAmplitude?: number;
  IsAdvancedMode?: boolean;
  GclkNumPerScan?: number;
  ScanCount?: number;
  RefNumPerVs?: number;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  RRemovePointCurrentAmplitude: number;
  GRemovePointCurrentAmplitude: number;
  BRemovePointCurrentAmplitude: number;
  FailureEliminationEn?: boolean;
}
export interface ChipICND2076RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RegisterList: bigint[];
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  RShadowEliminationLevel?: number;
  GShadowEliminationLevel?: number;
  BShadowEliminationLevel?: number;
  RShadowEliminationTime?: number;
  GShadowEliminationTime?: number;
  BShadowEliminationTime?: number;
  LowAshuniformity?: number;
  RLowGrayOffset?: number;
  GLowGrayOffset?: number;
  BLowGrayOffset?: number;
  RFirstLineDarkCompsentionTime?: number;
  GFirstLineDarkCompsentionTime?: number;
  BFirstLineDarkCompsentionTime?: number;
  RLowGrayFirstLineDarkCompsention?: number;
  GLowGrayFirstLineDarkCompsention?: number;
  BLowGrayFirstLineDarkCompsention?: number;
  RLowGrayFirstLineDarkCompsentionFineTuning?: number;
  GLowGrayFirstLineDarkCompsentionFineTuning?: number;
  BLowGrayFirstLineDarkCompsentionFineTuning?: number;
  RLowGrayFirstLineDarkCompsentionEn?: boolean;
  GLowGrayFirstLineDarkCompsentionEn?: boolean;
  BLowGrayFirstLineDarkCompsentionEn?: boolean;
  CouplingAdjustEnhacneModeEn?: boolean;
  CouplingOptimizationOne?: number;
  RCouplingOptimizationTwoEn?: boolean;
  GCouplingOptimizationTwoEn?: boolean;
  BCouplingOptimizationTwoEn?: boolean;
  RCouplingOptimizationTwo?: number;
  GCouplingOptimizationTwo?: number;
  BCouplingOptimizationTwo?: number;
  RSlowlyOpen?: number;
  GSlowlyOpen?: number;
  BSlowlyOpen?: number;
  RKneePointVoltage?: number;
  GKneePointVoltage?: number;
  BKneePointVoltage?: number;
  RCurrentGain?: number;
  GCurrentGain?: number;
  BCurrentGain?: number;
  RCurrentAmplitude?: number;
  GCurrentAmplitude?: number;
  BCurrentAmplitude?: number;
  IsAdvancedMode?: boolean;
  GclkNumPerScan?: number;
  ScanCount?: number;
  RefNumPerVs?: number;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  RRemovePointCurrentAmplitude: number;
  GRemovePointCurrentAmplitude: number;
  BRemovePointCurrentAmplitude: number;
  FailureEliminationEn?: boolean;
}
export interface ChipICND2076RGBVExtendProperty extends ChipICND2076RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2076RGBVExtendProperty';
}
export interface ChipICND2076RGBVExtendPropertyEncoded extends ChipICND2076RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2076RGBVExtendProperty';
}
