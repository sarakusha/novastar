import * as t from 'io-ts';
import * as common from '../lib/common';
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND3069ExtendPropertyBase: t.Type<
  ChipICND3069ExtendPropertyBase,
  ChipICND3069ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegLength: common.withDefault(common.Int32, 96), // #4475
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      ShadowEliminationLevel: common.UInt8, // #4479
      ShadowEliminationTime: common.UInt8, // #4491
      LowAshUniformity: common.UInt8, // #4503
      TheFirstSweepDarkCompensation: common.UInt8, // #4525
      TheFirstLineEn: common.Bool, // #4537
      TheFirstLineSlantsDarkCompensationTime: common.UInt8, // #4549
      TheFirstLineSlantsDarkCompensationTuning1: common.UInt8, // #4561
      TheFirstLineSlantsDarkCompensationTuning2: common.UInt8, // #4573
      EnableCoupling: common.Bool, // #4585
      CouplingToAdjustOne: common.UInt16, // #4597
      EnableCouplingToAdjustOne: common.Bool, // #4611
      EnableCouplingToAdjustOneTime: common.UInt16, // #4623
      CouplingToAdjustTwo: common.UInt16, // #4636
      EnableCouplingToAdjustTwo: common.Bool, // #4648
      EnableCouplingToAdjustTwoTime: common.UInt16, // #4660
      LowAshColorCastCompensation: common.UInt8, // #4673
      LowAshColorCastCompensationOne: common.UInt8, // #4688
      LowAshColorCastCompensationTwo: common.UInt8, // #4700
      LowAshLevelCompensationOne: common.UInt16, // #4712
      LowAshLevelCompensationTwo: common.UInt16, // #4725
      LowAshLevelCompensationThree: common.UInt16, // #4738
      LowAshLevelCompensationFour: common.UInt16, // #4751
      LowAshColorCastCompensationFive: common.UInt8, // #4764
      LowAshColorCastCompensationSix: common.UInt8, // #4776
      LowAshColorCastCompensationSeven: common.UInt8, // #4788
      LowAshColorCastCompensationEight: common.UInt8, // #4800
      LowAshColorCastCompensationNine: common.UInt8, // #4812
      LowAshColorCastCompensationTen: common.UInt8, // #4824
      LowAshTwoLevelCompensationOne: common.UInt16, // #4836
      LowAshTwoLevelCompensationTwo: common.UInt16, // #4849
      LowAshTwoLevelCompensationThree: common.UInt16, // #4862
      SlowlyOpen: common.UInt8, // #4875
      SlowlyOpenEnable: common.Bool, // #4887
      KneeVoltage: common.UInt8, // #4899
      TestGainEn: common.Bool, // #4911
      ElectricityAmend: common.UInt8, // #4926
      BlackEnergySaving: common.UInt8, // #4944
      HighRefreshMode: common.UInt8, // #4964
      Gain: common.UInt16, // #4992
      Iref: common.UInt16, // #5004
      EnableToRemoveBadPoints: common.Bool, // #5016
      CrossOptimization: common.Bool, // #5028
      HorizontalStripesImprove: common.Bool, // #5040
      CouplingToAdjustTimeEn: common.Bool, // #5052
      Q: common.UInt8, // #5064
      ScanType, // #5083
      RefreshTheNumberOfClusters: common.UInt16, // #5097
      GclkNumber: common.UInt16, // #5109
      GclkFreqP: common.UInt8, // #5122
      GclkFreqM: common.UInt8, // #5134
      InterpolationFrameMode: common.Bool, // #5147
      KickoffTimeForShadowElimination: common.UInt8, // #5159
      WaitingTime: common.UInt8,
    }),
  ],
  'ChipICND3069ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND3069ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND3069.decompiled.cs:4474
 */
export const ChipICND3069ExtendProperty: t.Type<
  ChipICND3069ExtendProperty,
  ChipICND3069ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND3069ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND3069ExtendProperty') }),
  ],
  'ChipICND3069ExtendProperty',
);
export interface ChipICND3069ExtendPropertyBase extends ChipBaseExtendPropey {
  RegLength: number;
  RegValue: number[];
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  LowAshUniformity?: number;
  TheFirstSweepDarkCompensation?: number;
  TheFirstLineEn?: boolean;
  TheFirstLineSlantsDarkCompensationTime?: number;
  TheFirstLineSlantsDarkCompensationTuning1?: number;
  TheFirstLineSlantsDarkCompensationTuning2?: number;
  EnableCoupling?: boolean;
  CouplingToAdjustOne?: number;
  EnableCouplingToAdjustOne?: boolean;
  EnableCouplingToAdjustOneTime?: number;
  CouplingToAdjustTwo?: number;
  EnableCouplingToAdjustTwo?: boolean;
  EnableCouplingToAdjustTwoTime?: number;
  LowAshColorCastCompensation?: number;
  LowAshColorCastCompensationOne?: number;
  LowAshColorCastCompensationTwo?: number;
  LowAshLevelCompensationOne?: number;
  LowAshLevelCompensationTwo?: number;
  LowAshLevelCompensationThree?: number;
  LowAshLevelCompensationFour?: number;
  LowAshColorCastCompensationFive?: number;
  LowAshColorCastCompensationSix?: number;
  LowAshColorCastCompensationSeven?: number;
  LowAshColorCastCompensationEight?: number;
  LowAshColorCastCompensationNine?: number;
  LowAshColorCastCompensationTen?: number;
  LowAshTwoLevelCompensationOne?: number;
  LowAshTwoLevelCompensationTwo?: number;
  LowAshTwoLevelCompensationThree?: number;
  SlowlyOpen?: number;
  SlowlyOpenEnable?: boolean;
  KneeVoltage?: number;
  TestGainEn?: boolean;
  ElectricityAmend?: number;
  BlackEnergySaving?: number;
  HighRefreshMode?: number;
  Gain?: number;
  Iref?: number;
  EnableToRemoveBadPoints?: boolean;
  CrossOptimization?: boolean;
  HorizontalStripesImprove?: boolean;
  CouplingToAdjustTimeEn?: boolean;
  Q?: number;
  ScanType?: ScanTypeEnum;
  RefreshTheNumberOfClusters?: number;
  GclkNumber?: number;
  GclkFreqP?: number;
  GclkFreqM?: number;
  InterpolationFrameMode?: boolean;
  KickoffTimeForShadowElimination?: number;
  WaitingTime?: number;
}
export interface ChipICND3069ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegLength: number;
  RegValue: number[];
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  LowAshUniformity?: number;
  TheFirstSweepDarkCompensation?: number;
  TheFirstLineEn?: boolean;
  TheFirstLineSlantsDarkCompensationTime?: number;
  TheFirstLineSlantsDarkCompensationTuning1?: number;
  TheFirstLineSlantsDarkCompensationTuning2?: number;
  EnableCoupling?: boolean;
  CouplingToAdjustOne?: number;
  EnableCouplingToAdjustOne?: boolean;
  EnableCouplingToAdjustOneTime?: number;
  CouplingToAdjustTwo?: number;
  EnableCouplingToAdjustTwo?: boolean;
  EnableCouplingToAdjustTwoTime?: number;
  LowAshColorCastCompensation?: number;
  LowAshColorCastCompensationOne?: number;
  LowAshColorCastCompensationTwo?: number;
  LowAshLevelCompensationOne?: number;
  LowAshLevelCompensationTwo?: number;
  LowAshLevelCompensationThree?: number;
  LowAshLevelCompensationFour?: number;
  LowAshColorCastCompensationFive?: number;
  LowAshColorCastCompensationSix?: number;
  LowAshColorCastCompensationSeven?: number;
  LowAshColorCastCompensationEight?: number;
  LowAshColorCastCompensationNine?: number;
  LowAshColorCastCompensationTen?: number;
  LowAshTwoLevelCompensationOne?: number;
  LowAshTwoLevelCompensationTwo?: number;
  LowAshTwoLevelCompensationThree?: number;
  SlowlyOpen?: number;
  SlowlyOpenEnable?: boolean;
  KneeVoltage?: number;
  TestGainEn?: boolean;
  ElectricityAmend?: number;
  BlackEnergySaving?: number;
  HighRefreshMode?: number;
  Gain?: number;
  Iref?: number;
  EnableToRemoveBadPoints?: boolean;
  CrossOptimization?: boolean;
  HorizontalStripesImprove?: boolean;
  CouplingToAdjustTimeEn?: boolean;
  Q?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  RefreshTheNumberOfClusters?: number;
  GclkNumber?: number;
  GclkFreqP?: number;
  GclkFreqM?: number;
  InterpolationFrameMode?: boolean;
  KickoffTimeForShadowElimination?: number;
  WaitingTime?: number;
}
export interface ChipICND3069ExtendProperty extends ChipICND3069ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND3069ExtendProperty';
}
export interface ChipICND3069ExtendPropertyEncoded extends ChipICND3069ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND3069ExtendProperty';
}
