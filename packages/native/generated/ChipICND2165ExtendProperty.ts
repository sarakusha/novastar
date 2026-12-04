import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2165ExtendPropertyBase: t.Type<
  ChipICND2165ExtendPropertyBase,
  ChipICND2165ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegLength: common.Int32_48, // #4685
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      TheFirstLineDarkCompensationStep: common.UInt8, // #4689
      SlowSpeedOpen: common.UInt8, // #4701
      LowGrayColorCompensation: common.UInt8, // #4713
      ShadowEliminationLevel: common.UInt8, // #4725
      ShadowEliminationTime: common.UInt8, // #4737
      TheFirstSweepDarkCompensation: common.UInt8, // #4749
      TheFirstLine: common.Bool, // #4762
      TheFirstLineSlantsDarkCompensationTuning: common.UInt8, // #4778
      TheFirstLineSlantsDarkCompensationTime: common.UInt8, // #4790
      LowAshColorCompensation: common.UInt8, // #4802
      LowAshColor: common.Bool, // #4814
      CouplingToAdjust: common.UInt8, // #4830
      EnableCouplingToAdjust: common.Bool, // #4842
      EnableCoupling: common.Bool, // #4854
      Gradientoptimization: common.Bool, // #4870
      GradientoptimizationPro: common.Bool, // #4886
      CouplingEnhancedMode: common.Bool, // #4902
      SlowOpen: common.UInt8, // #4914
      CrossCouplingToAdjust: common.UInt8, // #4965
      KneeVoltage: common.UInt8, // #4977
      Gain: common.UInt16, // #4989
      ScanType, // #5001
      LowAshUniformity: common.UInt8, // #5025
      RefreshTheNumberOfClusters: common.UInt16, // #5049
      SubFields: common.UInt8, // #5061
      GclkNumber: common.Int32, // #5073
      DisplayMode: common.UInt8, // #5085
      EnergySavingMode: common.UInt8, // #5097
      EnableToRemoveBadPoints: common.Bool, // #5123
      GclkFreqP: common.UInt8, // #5139
      GclkFreqM: common.UInt8, // #5151
      GclkFreqN: common.UInt8, // #5164
      TestGainEn: common.Bool, // #5176
      ChipMemberIndex: common.Int32, // #5191
      CurrentDecode: DecodeType,
    }),
  ],
  'ChipICND2165ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2165ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2165.decompiled.cs:4682
 */
export const ChipICND2165ExtendProperty: t.Type<
  ChipICND2165ExtendProperty,
  ChipICND2165ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2165ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2165ExtendProperty') }),
  ],
  'ChipICND2165ExtendProperty',
);
export interface ChipICND2165ExtendPropertyBase extends ChipBaseExtendPropey {
  RegLength: number;
  RegValue: number[];
  TheFirstLineDarkCompensationStep?: number;
  SlowSpeedOpen?: number;
  LowGrayColorCompensation?: number;
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  TheFirstSweepDarkCompensation?: number;
  TheFirstLine?: boolean;
  TheFirstLineSlantsDarkCompensationTuning?: number;
  TheFirstLineSlantsDarkCompensationTime?: number;
  LowAshColorCompensation?: number;
  LowAshColor?: boolean;
  CouplingToAdjust?: number;
  EnableCouplingToAdjust?: boolean;
  EnableCoupling?: boolean;
  Gradientoptimization?: boolean;
  GradientoptimizationPro?: boolean;
  CouplingEnhancedMode?: boolean;
  SlowOpen?: number;
  CrossCouplingToAdjust?: number;
  KneeVoltage?: number;
  Gain?: number;
  ScanType?: ScanTypeEnum;
  LowAshUniformity?: number;
  RefreshTheNumberOfClusters?: number;
  SubFields?: number;
  GclkNumber?: number;
  DisplayMode?: number;
  EnergySavingMode?: number;
  EnableToRemoveBadPoints?: boolean;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  TestGainEn?: boolean;
  ChipMemberIndex?: number;
  CurrentDecode?: DecodeTypeEnum;
}
export interface ChipICND2165ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegLength: number;
  RegValue: number[];
  TheFirstLineDarkCompensationStep?: number;
  SlowSpeedOpen?: number;
  LowGrayColorCompensation?: number;
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  TheFirstSweepDarkCompensation?: number;
  TheFirstLine?: boolean;
  TheFirstLineSlantsDarkCompensationTuning?: number;
  TheFirstLineSlantsDarkCompensationTime?: number;
  LowAshColorCompensation?: number;
  LowAshColor?: boolean;
  CouplingToAdjust?: number;
  EnableCouplingToAdjust?: boolean;
  EnableCoupling?: boolean;
  Gradientoptimization?: boolean;
  GradientoptimizationPro?: boolean;
  CouplingEnhancedMode?: boolean;
  SlowOpen?: number;
  CrossCouplingToAdjust?: number;
  KneeVoltage?: number;
  Gain?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  LowAshUniformity?: number;
  RefreshTheNumberOfClusters?: number;
  SubFields?: number;
  GclkNumber?: number;
  DisplayMode?: number;
  EnergySavingMode?: number;
  EnableToRemoveBadPoints?: boolean;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  TestGainEn?: boolean;
  ChipMemberIndex?: number;
  CurrentDecode?: keyof typeof DecodeTypeEnum;
}
export interface ChipICND2165ExtendProperty extends ChipICND2165ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2165ExtendProperty';
}
export interface ChipICND2165ExtendPropertyEncoded extends ChipICND2165ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2165ExtendProperty';
}
