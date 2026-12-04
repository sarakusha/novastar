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
      RegLength: common.Int32_48, // #4574
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      TheFirstLineDarkCompensationStep: common.UInt8, // #4578
      SlowSpeedOpen: common.UInt8, // #4590
      LowGrayColorCompensation: common.UInt8, // #4602
      ShadowEliminationLevel: common.UInt8, // #4614
      ShadowEliminationTime: common.UInt8, // #4626
      TheFirstSweepDarkCompensation: common.UInt8, // #4638
      TheFirstLine: common.Bool, // #4651
      TheFirstLineSlantsDarkCompensationTuning: common.UInt8, // #4667
      TheFirstLineSlantsDarkCompensationTime: common.UInt8, // #4679
      LowAshColorCompensation: common.UInt8, // #4691
      LowAshColor: common.Bool, // #4703
      CouplingToAdjust: common.UInt8, // #4719
      EnableCouplingToAdjust: common.Bool, // #4731
      EnableCoupling: common.Bool, // #4743
      Gradientoptimization: common.Bool, // #4759
      GradientoptimizationPro: common.Bool, // #4775
      CouplingEnhancedMode: common.Bool, // #4791
      SlowOpen: common.UInt8, // #4803
      CrossCouplingToAdjust: common.UInt8, // #4854
      KneeVoltage: common.UInt8, // #4866
      Gain: common.UInt16, // #4878
      ScanType, // #4890
      LowAshUniformity: common.UInt8, // #4914
      RefreshTheNumberOfClusters: common.UInt16, // #4938
      SubFields: common.UInt8, // #4950
      GclkNumber: common.Int32, // #4962
      DisplayMode: common.UInt8, // #4974
      EnergySavingMode: common.UInt8, // #4986
      EnableToRemoveBadPoints: common.Bool, // #5012
      GclkFreqP: common.UInt8, // #5028
      GclkFreqM: common.UInt8, // #5040
      GclkFreqN: common.UInt8, // #5053
      TestGainEn: common.Bool, // #5065
      ChipMemberIndex: common.Int32, // #5080
      CurrentDecode: DecodeType,
    }),
  ],
  'ChipICND2165ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2165ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2165.decompiled.cs:4571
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
