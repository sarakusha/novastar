import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipTBS5367RGBVExtendPropertyBase: t.Type<
  ChipTBS5367RGBVExtendPropertyBase,
  ChipTBS5367RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      FourtyBitProperty: common.XMLArray(common.UInt64, 'ulong'), // #5198
      IsAdvancedMode: common.Bool_true,
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #4414
      ChipLibVersion: common.UInt8, // #4416
      SpecialDataLen: common.Int32, // #4418
      SpecialRegisterAddr: common.UInt32, // #4420
      BlankingOneLevelR: common.UInt8, // #4422
      BlankingOneLevelG: common.UInt8, // #4434
      BlankingOneLevelB: common.UInt8, // #4446
      BlankingTwoTime: common.UInt8, // #4458
      HiddenOptimizationOneR: common.UInt8, // #4470
      HiddenOptimizationOneG: common.UInt8, // #4482
      HiddenOptimizationOneB: common.UInt8, // #4494
      HiddenOptimizationTwoR: common.Bool, // #4506
      HiddenOptimizationTwoG: common.Bool, // #4518
      HiddenOptimizationTwoB: common.Bool, // #4530
      LowGrayCompensationOneR: common.UInt8, // #4542
      LowGrayCompensationOneG: common.UInt8, // #4554
      LowGrayCompensationOneB: common.UInt8, // #4566
      LowGrayCompensationTwoR: common.UInt8, // #4578
      LowGrayCompensationTwoG: common.UInt8, // #4590
      LowGrayCompensationTwoB: common.UInt8, // #4602
      LowgrayDeviationCompensation3R: common.UInt8, // #4614
      LowgrayDeviationCompensation3G: common.UInt8, // #4626
      LowgrayDeviationCompensation3B: common.UInt8, // #4638
      LowgrayBrightCompensationTime: common.UInt8, // #4650
      LowgrayBrightCompensation1R: common.UInt8, // #4662
      LowgrayBrightCompensation1G: common.UInt8, // #4674
      LowgrayBrightCompensation1B: common.UInt8, // #4686
      GradualTransitionOptimization1: common.UInt8, // #4698
      GradualTransitionOptimization2R: common.UInt8, // #4710
      GradualTransitionOptimization2G: common.UInt8, // #4722
      GradualTransitionOptimization2B: common.UInt8, // #4734
      GradualTransitionOptimization3R: common.UInt8, // #4746
      GradualTransitionOptimization3G: common.UInt8, // #4758
      GradualTransitionOptimization3B: common.UInt8, // #4770
      CouplingOptimizationOneR: common.UInt8, // #4782
      CouplingOptimizationOneG: common.UInt8, // #4794
      CouplingOptimizationOneB: common.UInt8, // #4806
      CouplingOptimizationTwoR: common.UInt8, // #4818
      CouplingOptimizationTwoG: common.UInt8, // #4830
      CouplingOptimizationTwoB: common.UInt8, // #4842
      CouplingOptimizationModeR: common.UInt8, // #4854
      CouplingOptimizationModeG: common.UInt8, // #4866
      CouplingOptimizationModeB: common.UInt8, // #4878
      KneeVoltageR: common.UInt8, // #4890
      KneeVoltageG: common.UInt8, // #4902
      KneeVoltageB: common.UInt8, // #4914
      CurrentGearR: common.UInt8, // #4926
      CurrentGearG: common.UInt8, // #4938
      CurrentGearB: common.UInt8, // #4950
      CurrentGainR: common.UInt8, // #4962
      CurrentGainG: common.UInt8, // #4974
      CurrentGainB: common.UInt8, // #4986
      OpenDetectionVoltageR: common.UInt8, // #5078
      OpenDetectionVoltageG: common.UInt8, // #5090
      OpenDetectionVoltageB: common.UInt8, // #5102
      ShutdownDetectionVoltage: common.UInt8, // #5114
      ScanMode: common.UInt8, // #5126
      RowBlankingEnhancement: common.Bool, // #5138
      CompensationEnabled: common.Bool, // #5150
      RowBlankingVolToThirtyOne: common.UInt8, // #5162
      RowBlankingVolToFifteen: common.UInt8, // #5174
      RowBlankingTime: common.UInt8, // #5186
      ScanGapTime: common.UInt8, // #5210
      TestGrade: common.UInt16, // #5212
      IsGrayClockCalcByDclk: common.UInt8, // #5214
      ScreenEnergySaving: common.UInt8, // #5226
      EnableOpenCircuitProtection: common.Bool, // #5269
      EnableShutdownCircuitProtection: common.Bool, // #5281
      PartNumPerRef: common.UInt8, // #5351
      RefNumPerVs: common.UInt8, // #5363
      GrayDepth: common.UInt8, // #5375
      GclkFreqN: common.UInt8, // #5387
      GclkFreqM: common.UInt8, // #5399
      GclkFreqP: common.UInt8, // #5411
      RegThreeFifteenToEight: common.UInt8, // #5423
      RegFourTwentyThreeToSixteen: common.UInt8, // #5435
      RegFourThirtyOneToTwentyFour: common.UInt8, // #5447
      RegFourFourtyOneToThirtyFour: common.UInt8, // #5459
      RegTwoTwentySixToSixteen: common.UInt16, // #5471
      RegOneTwentyThreeToTwentyTwo: common.UInt8, // #5483
      RegTwoTwentySixToTwentyThree: common.UInt8, // #5495
      GrayClockActualWithDivFreq: common.UInt8,
    }),
  ],
  'ChipTBS5367RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipTBS5367RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTBS3268.decompiled.cs:4407
 */
export const ChipTBS5367RGBVExtendProperty: t.Type<
  ChipTBS5367RGBVExtendProperty,
  ChipTBS5367RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTBS5367RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTBS5367RGBVExtendProperty') }),
  ],
  'ChipTBS5367RGBVExtendProperty',
);
export interface ChipTBS5367RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  FourtyBitProperty: bigint[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  BlankingOneLevelR?: number;
  BlankingOneLevelG?: number;
  BlankingOneLevelB?: number;
  BlankingTwoTime?: number;
  HiddenOptimizationOneR?: number;
  HiddenOptimizationOneG?: number;
  HiddenOptimizationOneB?: number;
  HiddenOptimizationTwoR?: boolean;
  HiddenOptimizationTwoG?: boolean;
  HiddenOptimizationTwoB?: boolean;
  LowGrayCompensationOneR?: number;
  LowGrayCompensationOneG?: number;
  LowGrayCompensationOneB?: number;
  LowGrayCompensationTwoR?: number;
  LowGrayCompensationTwoG?: number;
  LowGrayCompensationTwoB?: number;
  LowgrayDeviationCompensation3R?: number;
  LowgrayDeviationCompensation3G?: number;
  LowgrayDeviationCompensation3B?: number;
  LowgrayBrightCompensationTime?: number;
  LowgrayBrightCompensation1R?: number;
  LowgrayBrightCompensation1G?: number;
  LowgrayBrightCompensation1B?: number;
  GradualTransitionOptimization1?: number;
  GradualTransitionOptimization2R?: number;
  GradualTransitionOptimization2G?: number;
  GradualTransitionOptimization2B?: number;
  GradualTransitionOptimization3R?: number;
  GradualTransitionOptimization3G?: number;
  GradualTransitionOptimization3B?: number;
  CouplingOptimizationOneR?: number;
  CouplingOptimizationOneG?: number;
  CouplingOptimizationOneB?: number;
  CouplingOptimizationTwoR?: number;
  CouplingOptimizationTwoG?: number;
  CouplingOptimizationTwoB?: number;
  CouplingOptimizationModeR?: number;
  CouplingOptimizationModeG?: number;
  CouplingOptimizationModeB?: number;
  KneeVoltageR?: number;
  KneeVoltageG?: number;
  KneeVoltageB?: number;
  CurrentGearR?: number;
  CurrentGearG?: number;
  CurrentGearB?: number;
  CurrentGainR?: number;
  CurrentGainG?: number;
  CurrentGainB?: number;
  OpenDetectionVoltageR?: number;
  OpenDetectionVoltageG?: number;
  OpenDetectionVoltageB?: number;
  ShutdownDetectionVoltage?: number;
  ScanMode?: number;
  RowBlankingEnhancement?: boolean;
  CompensationEnabled?: boolean;
  RowBlankingVolToThirtyOne?: number;
  RowBlankingVolToFifteen?: number;
  RowBlankingTime?: number;
  ScanGapTime?: number;
  IsAdvancedMode: boolean;
  TestGrade?: number;
  IsGrayClockCalcByDclk?: number;
  ScreenEnergySaving?: number;
  EnableOpenCircuitProtection?: boolean;
  EnableShutdownCircuitProtection?: boolean;
  PartNumPerRef?: number;
  RefNumPerVs?: number;
  GrayDepth?: number;
  GclkFreqN?: number;
  GclkFreqM?: number;
  GclkFreqP?: number;
  RegThreeFifteenToEight?: number;
  RegFourTwentyThreeToSixteen?: number;
  RegFourThirtyOneToTwentyFour?: number;
  RegFourFourtyOneToThirtyFour?: number;
  RegTwoTwentySixToSixteen?: number;
  RegOneTwentyThreeToTwentyTwo?: number;
  RegTwoTwentySixToTwentyThree?: number;
  GrayClockActualWithDivFreq?: number;
}
export type ChipTBS5367RGBVExtendPropertyBaseEncoded = ChipTBS5367RGBVExtendPropertyBase;
export interface ChipTBS5367RGBVExtendProperty extends ChipTBS5367RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipTBS5367RGBVExtendProperty';
}
export type ChipTBS5367RGBVExtendPropertyEncoded = ChipTBS5367RGBVExtendProperty;
