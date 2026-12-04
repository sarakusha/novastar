import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2210RGBVExtendPropertyBase: t.Type<
  ChipICND2210RGBVExtendPropertyBase,
  ChipICND2210RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.withDefault(common.Int32, 40), // #45
      RegisterList: common.XMLArray(common.UInt16, 'ushort'), // #620
      RRemovePointCurrentAmplitude: common.UInt8_2, // #633
      GRemovePointCurrentAmplitude: common.UInt8_16, // #635
      BRemovePointCurrentAmplitude: common.UInt8_16, // #699
      IsAdvancedMode: common.Bool_false,
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #67
      RShadowEliminationLevel: common.UInt8, // #69
      GShadowEliminationLevel: common.UInt8, // #81
      BShadowEliminationLevel: common.UInt8, // #93
      RShadowEliminationTime: common.UInt8, // #105
      GShadowEliminationTime: common.UInt8, // #117
      BShadowEliminationTime: common.UInt8, // #129
      LowAshuniformity: common.UInt8, // #141
      ShadowEliminationEn: common.Bool, // #153
      ShadowEliminationEhancedEn: common.Bool, // #165
      RLowGrayOffset: common.UInt8, // #177
      GLowGrayOffset: common.UInt8, // #192
      BLowGrayOffset: common.UInt8, // #207
      FirstLineDarkEn: common.Bool, // #222
      RLowGrayFirstLineDarkCompsention: common.UInt16, // #234
      GLowGrayFirstLineDarkCompsention: common.UInt16, // #246
      BLowGrayFirstLineDarkCompsention: common.UInt16, // #258
      RLowGrayFirstLineDarkCompsentionTime: common.UInt8, // #270
      GLowGrayFirstLineDarkCompsentionTime: common.UInt8, // #282
      BLowGrayFirstLineDarkCompsentionTime: common.UInt8, // #294
      CouplingAdjustEnhacneModeEn: common.Bool, // #306
      RCouplingOptimizationOne: common.UInt8, // #318
      GCouplingOptimizationOne: common.UInt8, // #330
      BCouplingOptimizationOne: common.UInt8, // #342
      RCouplingOptimizationTwoEn: common.Bool, // #354
      GCouplingOptimizationTwoEn: common.Bool, // #366
      BCouplingOptimizationTwoEn: common.Bool, // #378
      RCouplingOptimizationTwo: common.UInt8, // #390
      GCouplingOptimizationTwo: common.UInt8, // #402
      BCouplingOptimizationTwo: common.UInt8, // #414
      RSlowlyOpen: common.UInt8, // #426
      GSlowlyOpen: common.UInt8, // #438
      BSlowlyOpen: common.UInt8, // #450
      RKneePointVoltage: common.UInt8, // #462
      GKneePointVoltage: common.UInt8, // #474
      BKneePointVoltage: common.UInt8, // #486
      LineShadowEliminationLevel: common.UInt8, // #498
      LineShadowEliminationMode: common.UInt8, // #510
      FailureEliminationEn: common.Bool, // #522
      BlackScreenSavingEn: common.Bool, // #524
      RCurrentGain: common.UInt8, // #536
      GCurrentGain: common.UInt8, // #548
      BCurrentGain: common.UInt8, // #560
      RCurrentAmplitude: common.UInt8, // #572
      GCurrentAmplitude: common.UInt8, // #584
      BCurrentAmplitude: common.UInt8, // #596
      RefreshGroupNum: common.UInt8, // #608
      RowGrayLevel: common.UInt8, // #637
      ScanCountOfChipOne: common.UInt8, // #639
      ScanCountOfChipTwo: common.UInt8, // #651
      ScanCountOfChipThree: common.UInt8, // #663
      ScanCountOfChipFour: common.UInt8, // #675
      Line_Len: common.UInt16, // #687
      Row_Len: common.UInt16, // #711
      GclkFreqP: common.UInt8, // #723
      GclkFreqM: common.UInt8, // #735
      GclkFreqN: common.UInt8, // #752
      SpecialDataLen: common.Int32, // #774
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipICND2210RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2210RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2210.decompiled.cs:44
 */
export const ChipICND2210RGBVExtendProperty: t.Type<
  ChipICND2210RGBVExtendProperty,
  ChipICND2210RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2210RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2210RGBVExtendProperty') }),
  ],
  'ChipICND2210RGBVExtendProperty',
);
export interface ChipICND2210RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterList: number[];
  IsUseNewModule?: boolean;
  RShadowEliminationLevel?: number;
  GShadowEliminationLevel?: number;
  BShadowEliminationLevel?: number;
  RShadowEliminationTime?: number;
  GShadowEliminationTime?: number;
  BShadowEliminationTime?: number;
  LowAshuniformity?: number;
  ShadowEliminationEn?: boolean;
  ShadowEliminationEhancedEn?: boolean;
  RLowGrayOffset?: number;
  GLowGrayOffset?: number;
  BLowGrayOffset?: number;
  FirstLineDarkEn?: boolean;
  RLowGrayFirstLineDarkCompsention?: number;
  GLowGrayFirstLineDarkCompsention?: number;
  BLowGrayFirstLineDarkCompsention?: number;
  RLowGrayFirstLineDarkCompsentionTime?: number;
  GLowGrayFirstLineDarkCompsentionTime?: number;
  BLowGrayFirstLineDarkCompsentionTime?: number;
  CouplingAdjustEnhacneModeEn?: boolean;
  RCouplingOptimizationOne?: number;
  GCouplingOptimizationOne?: number;
  BCouplingOptimizationOne?: number;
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
  LineShadowEliminationLevel?: number;
  LineShadowEliminationMode?: number;
  FailureEliminationEn?: boolean;
  BlackScreenSavingEn?: boolean;
  RCurrentGain?: number;
  GCurrentGain?: number;
  BCurrentGain?: number;
  RCurrentAmplitude?: number;
  GCurrentAmplitude?: number;
  BCurrentAmplitude?: number;
  RefreshGroupNum?: number;
  RowGrayLevel?: number;
  RRemovePointCurrentAmplitude: number;
  GRemovePointCurrentAmplitude: number;
  BRemovePointCurrentAmplitude: number;
  ScanCountOfChipOne?: number;
  ScanCountOfChipTwo?: number;
  ScanCountOfChipThree?: number;
  ScanCountOfChipFour?: number;
  Line_Len?: number;
  Row_Len?: number;
  IsAdvancedMode: boolean;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipICND2210RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RegisterList: number[];
  IsUseNewModule?: boolean;
  RShadowEliminationLevel?: number;
  GShadowEliminationLevel?: number;
  BShadowEliminationLevel?: number;
  RShadowEliminationTime?: number;
  GShadowEliminationTime?: number;
  BShadowEliminationTime?: number;
  LowAshuniformity?: number;
  ShadowEliminationEn?: boolean;
  ShadowEliminationEhancedEn?: boolean;
  RLowGrayOffset?: number;
  GLowGrayOffset?: number;
  BLowGrayOffset?: number;
  FirstLineDarkEn?: boolean;
  RLowGrayFirstLineDarkCompsention?: number;
  GLowGrayFirstLineDarkCompsention?: number;
  BLowGrayFirstLineDarkCompsention?: number;
  RLowGrayFirstLineDarkCompsentionTime?: number;
  GLowGrayFirstLineDarkCompsentionTime?: number;
  BLowGrayFirstLineDarkCompsentionTime?: number;
  CouplingAdjustEnhacneModeEn?: boolean;
  RCouplingOptimizationOne?: number;
  GCouplingOptimizationOne?: number;
  BCouplingOptimizationOne?: number;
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
  LineShadowEliminationLevel?: number;
  LineShadowEliminationMode?: number;
  FailureEliminationEn?: boolean;
  BlackScreenSavingEn?: boolean;
  RCurrentGain?: number;
  GCurrentGain?: number;
  BCurrentGain?: number;
  RCurrentAmplitude?: number;
  GCurrentAmplitude?: number;
  BCurrentAmplitude?: number;
  RefreshGroupNum?: number;
  RowGrayLevel?: number;
  RRemovePointCurrentAmplitude: number;
  GRemovePointCurrentAmplitude: number;
  BRemovePointCurrentAmplitude: number;
  ScanCountOfChipOne?: number;
  ScanCountOfChipTwo?: number;
  ScanCountOfChipThree?: number;
  ScanCountOfChipFour?: number;
  Line_Len?: number;
  Row_Len?: number;
  IsAdvancedMode: boolean;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipICND2210RGBVExtendProperty extends ChipICND2210RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2210RGBVExtendProperty';
}
export interface ChipICND2210RGBVExtendPropertyEncoded extends ChipICND2210RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2210RGBVExtendProperty';
}
