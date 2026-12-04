import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTBS5367RGBVExtendPropertyBase: t.Type<
  ChipTBS5367RGBVExtendPropertyBase,
  ChipTBS5367RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      FourtyBitProperty: common.XMLArray(common.UInt64, 'ulong'), // #5229
      IsAdvancedMode: common.Bool_true,
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #4445
      ChipLibVersion: common.UInt8, // #4447
      SpecialDataLen: common.Int32, // #4449
      SpecialRegisterAddr: common.UInt32, // #4451
      BlankingOneLevelR: common.UInt8, // #4453
      BlankingOneLevelG: common.UInt8, // #4465
      BlankingOneLevelB: common.UInt8, // #4477
      BlankingTwoTime: common.UInt8, // #4489
      HiddenOptimizationOneR: common.UInt8, // #4501
      HiddenOptimizationOneG: common.UInt8, // #4513
      HiddenOptimizationOneB: common.UInt8, // #4525
      HiddenOptimizationTwoR: common.Bool, // #4537
      HiddenOptimizationTwoG: common.Bool, // #4549
      HiddenOptimizationTwoB: common.Bool, // #4561
      LowGrayCompensationOneR: common.UInt8, // #4573
      LowGrayCompensationOneG: common.UInt8, // #4585
      LowGrayCompensationOneB: common.UInt8, // #4597
      LowGrayCompensationTwoR: common.UInt8, // #4609
      LowGrayCompensationTwoG: common.UInt8, // #4621
      LowGrayCompensationTwoB: common.UInt8, // #4633
      LowgrayDeviationCompensation3R: common.UInt8, // #4645
      LowgrayDeviationCompensation3G: common.UInt8, // #4657
      LowgrayDeviationCompensation3B: common.UInt8, // #4669
      LowgrayBrightCompensationTime: common.UInt8, // #4681
      LowgrayBrightCompensation1R: common.UInt8, // #4693
      LowgrayBrightCompensation1G: common.UInt8, // #4705
      LowgrayBrightCompensation1B: common.UInt8, // #4717
      GradualTransitionOptimization1: common.UInt8, // #4729
      GradualTransitionOptimization2R: common.UInt8, // #4741
      GradualTransitionOptimization2G: common.UInt8, // #4753
      GradualTransitionOptimization2B: common.UInt8, // #4765
      GradualTransitionOptimization3R: common.UInt8, // #4777
      GradualTransitionOptimization3G: common.UInt8, // #4789
      GradualTransitionOptimization3B: common.UInt8, // #4801
      CouplingOptimizationOneR: common.UInt8, // #4813
      CouplingOptimizationOneG: common.UInt8, // #4825
      CouplingOptimizationOneB: common.UInt8, // #4837
      CouplingOptimizationTwoR: common.UInt8, // #4849
      CouplingOptimizationTwoG: common.UInt8, // #4861
      CouplingOptimizationTwoB: common.UInt8, // #4873
      CouplingOptimizationModeR: common.UInt8, // #4885
      CouplingOptimizationModeG: common.UInt8, // #4897
      CouplingOptimizationModeB: common.UInt8, // #4909
      KneeVoltageR: common.UInt8, // #4921
      KneeVoltageG: common.UInt8, // #4933
      KneeVoltageB: common.UInt8, // #4945
      CurrentGearR: common.UInt8, // #4957
      CurrentGearG: common.UInt8, // #4969
      CurrentGearB: common.UInt8, // #4981
      CurrentGainR: common.UInt8, // #4993
      CurrentGainG: common.UInt8, // #5005
      CurrentGainB: common.UInt8, // #5017
      OpenDetectionVoltageR: common.UInt8, // #5109
      OpenDetectionVoltageG: common.UInt8, // #5121
      OpenDetectionVoltageB: common.UInt8, // #5133
      ShutdownDetectionVoltage: common.UInt8, // #5145
      ScanMode: common.UInt8, // #5157
      RowBlankingEnhancement: common.Bool, // #5169
      CompensationEnabled: common.Bool, // #5181
      RowBlankingVolToThirtyOne: common.UInt8, // #5193
      RowBlankingVolToFifteen: common.UInt8, // #5205
      RowBlankingTime: common.UInt8, // #5217
      ScanGapTime: common.UInt8, // #5241
      TestGrade: common.UInt16, // #5243
      IsGrayClockCalcByDclk: common.UInt8, // #5245
      ScreenEnergySaving: common.UInt8, // #5257
      EnableOpenCircuitProtection: common.Bool, // #5300
      EnableShutdownCircuitProtection: common.Bool, // #5312
      PartNumPerRef: common.UInt8, // #5382
      RefNumPerVs: common.UInt8, // #5394
      GrayDepth: common.UInt8, // #5406
      GclkFreqN: common.UInt8, // #5418
      GclkFreqM: common.UInt8, // #5430
      GclkFreqP: common.UInt8, // #5442
      RegThreeFifteenToEight: common.UInt8, // #5454
      RegFourTwentyThreeToSixteen: common.UInt8, // #5466
      RegFourThirtyOneToTwentyFour: common.UInt8, // #5478
      RegFourFourtyOneToThirtyFour: common.UInt8, // #5490
      RegTwoTwentySixToSixteen: common.UInt16, // #5502
      RegOneTwentyThreeToTwentyTwo: common.UInt8, // #5514
      RegTwoTwentySixToTwentyThree: common.UInt8, // #5526
      GrayClockActualWithDivFreq: common.UInt8,
    }),
  ],
  'ChipTBS5367RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipTBS5367RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTBS3268.decompiled.cs:4438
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
export interface ChipTBS5367RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipTBS5367RGBVExtendProperty extends ChipTBS5367RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipTBS5367RGBVExtendProperty';
}
export interface ChipTBS5367RGBVExtendPropertyEncoded extends ChipTBS5367RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTBS5367RGBVExtendProperty';
}
