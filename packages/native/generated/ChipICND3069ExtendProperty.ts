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
      RegLength: common.withDefault(common.Int32, 96), // #4295
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      ShadowEliminationLevel: common.UInt8, // #4299
      ShadowEliminationTime: common.UInt8, // #4311
      LowAshUniformity: common.UInt8, // #4323
      TheFirstSweepDarkCompensation: common.UInt8, // #4345
      TheFirstLineEn: common.Bool, // #4357
      TheFirstLineSlantsDarkCompensationTime: common.UInt8, // #4369
      TheFirstLineSlantsDarkCompensationTuning1: common.UInt8, // #4381
      TheFirstLineSlantsDarkCompensationTuning2: common.UInt8, // #4393
      EnableCoupling: common.Bool, // #4405
      CouplingToAdjustOne: common.UInt16, // #4417
      EnableCouplingToAdjustOne: common.Bool, // #4431
      EnableCouplingToAdjustOneTime: common.UInt16, // #4443
      CouplingToAdjustTwo: common.UInt16, // #4456
      EnableCouplingToAdjustTwo: common.Bool, // #4468
      EnableCouplingToAdjustTwoTime: common.UInt16, // #4480
      LowAshColorCastCompensation: common.UInt8, // #4493
      LowAshColorCastCompensationOne: common.UInt8, // #4508
      LowAshColorCastCompensationTwo: common.UInt8, // #4520
      LowAshLevelCompensationOne: common.UInt16, // #4532
      LowAshLevelCompensationTwo: common.UInt16, // #4545
      LowAshLevelCompensationThree: common.UInt16, // #4558
      LowAshLevelCompensationFour: common.UInt16, // #4571
      LowAshColorCastCompensationFive: common.UInt8, // #4584
      LowAshColorCastCompensationSix: common.UInt8, // #4596
      LowAshColorCastCompensationSeven: common.UInt8, // #4608
      LowAshColorCastCompensationEight: common.UInt8, // #4620
      LowAshColorCastCompensationNine: common.UInt8, // #4632
      LowAshColorCastCompensationTen: common.UInt8, // #4644
      LowAshTwoLevelCompensationOne: common.UInt16, // #4656
      LowAshTwoLevelCompensationTwo: common.UInt16, // #4669
      LowAshTwoLevelCompensationThree: common.UInt16, // #4682
      SlowlyOpen: common.UInt8, // #4695
      SlowlyOpenEnable: common.Bool, // #4707
      KneeVoltage: common.UInt8, // #4719
      TestGainEn: common.Bool, // #4731
      ElectricityAmend: common.UInt8, // #4746
      BlackEnergySaving: common.UInt8, // #4764
      HighRefreshMode: common.UInt8, // #4784
      Gain: common.UInt16, // #4812
      Iref: common.UInt16, // #4824
      EnableToRemoveBadPoints: common.Bool, // #4836
      Q: common.UInt8, // #4848
      ScanType, // #4867
      RefreshTheNumberOfClusters: common.UInt16, // #4881
      GclkNumber: common.UInt16, // #4893
      GclkFreqP: common.UInt8, // #4906
      GclkFreqM: common.UInt8, // #4918
      InterpolationFrameMode: common.Bool, // #4931
      KickoffTimeForShadowElimination: common.UInt8, // #4943
      WaitingTime: common.UInt8,
    }),
  ],
  'ChipICND3069ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND3069ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND3069.decompiled.cs:4294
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
