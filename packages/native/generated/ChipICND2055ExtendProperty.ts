import * as t from 'io-ts';
import * as common from '../lib/common';
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2055ExtendPropertyBase: t.Type<
  ChipICND2055ExtendPropertyBase,
  ChipICND2055ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      ScanType: common.withDefault(ScanType, 'Scan_32'), // #48683
      RefreshTheNumberOfClusters: common.UInt8_31, // #48701
      SubFields: common.UInt8_4, // #48742
      ShadowEliminationLevel: common.UInt8_29, // #48767
      ShadowEliminationTime: common.UInt8_1, // #48789
      LowAshUniformity: common.UInt8_2, // #48811
      TheFirstSweepDarkCompensation: common.UInt8_8, // #48890
      TheFirstLineSlantsDarkCompensationTime: common.UInt8_4, // #48934
      CouplingToAdjust: common.UInt8_8, // #48996
      CrossCouplingToAdjust: common.UInt8_1, // #49036
      SlowlyOpening: common.UInt8_1, // #49070
      DclkNumPerScanRegPart: common.Int32_77, // #49127
      Gain: common.UInt16_185, // #49145
      GclkFreqP: common.UInt8_12, // #49163
      GclkFreqM: common.UInt8_3, // #49185
      GclkFreqN: common.UInt8_2, // #49207
      Group_Num: common.UInt8_32, // #49229
      GclkNum: common.UInt16_128, // #49255
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #49305
      FirstRegValue: common.UInt16_85, // #49318
      SecondRegValue: common.UInt16_341, // #49337
      ThreeRegValue: common.UInt16_543, // #49356
      FourRegValue: common.UInt16_799, // #49375
      FiveRegValue: common.UInt16_1027, // #49395
      SixRegValue: common.UInt16_1292, // #49415
      SevenRegValue: common.UInt16_1538, // #49435
      EightRegValue: common.UInt16_1824, // #49455
      NineRegValue: common.UInt16_2080, // #49475
      TenRegValue: common.UInt16_2312, // #49495
      ElevenRegValue: common.UInt16_2568, // #49514
      TwelveRegValue: common.UInt16_2944, // #49533
      ThirteenRegValue: common.UInt16_3073, // #49552
      ForteenRegValue: common.UInt16_3329, // #49572
      FifteenRegValue: common.UInt16_3588, // #49592
      SixteenRegValue: common.UInt16_3841, // #49612
      SeveteenRegValue: common.UInt16_4226, // #49632
      EighteenRegValue: common.UInt16_4385, // #49652
      NineteenRegValue: common.UInt16_4609, // #49671
      TwentyRegValue: common.withDefault(common.UInt16, 4872), // #49690
      TwentyOneRegValue: common.UInt16_5120, // #49710
      TwentyTwoRegValue: common.UInt16_5376, // #49729
      TwentyThreeRegValue: common.UInt16_5632, // #49748
      TwentyFourRegValue: common.UInt16_6128, // #49768
      TwentyFiveRegValue: common.UInt16_6175, // #49787
      TwentySixRegValue: common.UInt16_6400, // #49807
      TwentySevenRegValue: common.UInt16_6687, // #49827
      TwentyEightRegValue: common.UInt16_6928, // #49846
      TwentyNineRegValue: common.UInt16_7376, // #49865
      ThirtyRegValue: common.UInt16_7434, // #49885
      ThirtyOneRegValue: common.UInt16_7746, // #49905
      ThirtyTwoRegValue: common.UInt16_7940, // #49925
      ThirtyThreeRegValue: common.UInt16_8200, // #49945
      ThirtyFourRegValue: common.UInt16_8449, // #49966
      ThirtyFiveRegValue: common.UInt16_8732, // #49985
      ThirtySixRegValue: common.UInt16_28672, // #50004
      ThirtySevenRegValue: common.UInt16_28928, // #50023
      ThirtyEightRegValue: common.UInt16_29184, // #50042
      ThirtyNineRegValue: common.UInt16_29440, // #50061
      FortyRegValue: common.UInt16_29696, // #50080
      FortyOneRegValue: common.UInt16_61440, // #50099
      FortyTwoRegValue: common.UInt16_61696, // #50118
      FortyThreeRegValue: common.UInt16_61952, // #50137
      FortyFourRegValue: common.UInt16_62208, // #50156
      FortyFiveRegValue: common.UInt16_62464, // #50175
      FortySixRegValue: common.UInt16_62720, // #50194
      FortySevenRegValue: common.UInt16_8960,
    }),
    t.partial({
      DisplayMode: common.UInt8, // #48833
      FineTuningTheFirstSweepDarkCompensationEnable: common.Bool, // #48872
      FineTuningTheFirstSweepDarkCompensation: common.UInt8, // #48912
      LowAshColorCompensation: common.UInt8, // #48956
      EnableCouplingToAdjust: common.Bool, // #48978
      CouplingEnhancedMode: common.Bool, // #49014
      CrossCouplingToAdjustN: common.UInt8, // #49052
      KneeVoltage: common.UInt8, // #49088
      EnergySavingMode: common.UInt8, // #49105
      EnableToRemoveBadPoints: common.Bool, // #49279
      IsAdvancedMode: common.Bool,
    }),
  ],
  'ChipICND2055ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2055ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:48520
 */
export const ChipICND2055ExtendProperty: t.Type<
  ChipICND2055ExtendProperty,
  ChipICND2055ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2055ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2055ExtendProperty') }),
  ],
  'ChipICND2055ExtendProperty',
);
export interface ChipICND2055ExtendPropertyBase extends ChipBaseExtendPropey {
  ScanType: ScanTypeEnum;
  RefreshTheNumberOfClusters: number;
  SubFields: number;
  DisplayMode?: number;
  ShadowEliminationLevel: number;
  ShadowEliminationTime: number;
  LowAshUniformity: number;
  TheFirstSweepDarkCompensation: number;
  FineTuningTheFirstSweepDarkCompensationEnable?: boolean;
  FineTuningTheFirstSweepDarkCompensation?: number;
  TheFirstLineSlantsDarkCompensationTime: number;
  LowAshColorCompensation?: number;
  CouplingToAdjust: number;
  EnableCouplingToAdjust?: boolean;
  CouplingEnhancedMode?: boolean;
  CrossCouplingToAdjust: number;
  CrossCouplingToAdjustN?: number;
  SlowlyOpening: number;
  KneeVoltage?: number;
  DclkNumPerScanRegPart: number;
  EnergySavingMode?: number;
  EnableToRemoveBadPoints?: boolean;
  Gain: number;
  GclkFreqP: number;
  GclkFreqM: number;
  GclkFreqN: number;
  Group_Num: number;
  GclkNum: number;
  RegValue: number[];
  IsAdvancedMode?: boolean;
  FirstRegValue: number;
  SecondRegValue: number;
  ThreeRegValue: number;
  FourRegValue: number;
  FiveRegValue: number;
  SixRegValue: number;
  SevenRegValue: number;
  EightRegValue: number;
  NineRegValue: number;
  TenRegValue: number;
  ElevenRegValue: number;
  TwelveRegValue: number;
  ThirteenRegValue: number;
  ForteenRegValue: number;
  FifteenRegValue: number;
  SixteenRegValue: number;
  SeveteenRegValue: number;
  EighteenRegValue: number;
  NineteenRegValue: number;
  TwentyRegValue: number;
  TwentyOneRegValue: number;
  TwentyTwoRegValue: number;
  TwentyThreeRegValue: number;
  TwentyFourRegValue: number;
  TwentyFiveRegValue: number;
  TwentySixRegValue: number;
  TwentySevenRegValue: number;
  TwentyEightRegValue: number;
  TwentyNineRegValue: number;
  ThirtyRegValue: number;
  ThirtyOneRegValue: number;
  ThirtyTwoRegValue: number;
  ThirtyThreeRegValue: number;
  ThirtyFourRegValue: number;
  ThirtyFiveRegValue: number;
  ThirtySixRegValue: number;
  ThirtySevenRegValue: number;
  ThirtyEightRegValue: number;
  ThirtyNineRegValue: number;
  FortyRegValue: number;
  FortyOneRegValue: number;
  FortyTwoRegValue: number;
  FortyThreeRegValue: number;
  FortyFourRegValue: number;
  FortyFiveRegValue: number;
  FortySixRegValue: number;
  FortySevenRegValue: number;
}
export interface ChipICND2055ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  ScanType: keyof typeof ScanTypeEnum;
  RefreshTheNumberOfClusters: number;
  SubFields: number;
  DisplayMode?: number;
  ShadowEliminationLevel: number;
  ShadowEliminationTime: number;
  LowAshUniformity: number;
  TheFirstSweepDarkCompensation: number;
  FineTuningTheFirstSweepDarkCompensationEnable?: boolean;
  FineTuningTheFirstSweepDarkCompensation?: number;
  TheFirstLineSlantsDarkCompensationTime: number;
  LowAshColorCompensation?: number;
  CouplingToAdjust: number;
  EnableCouplingToAdjust?: boolean;
  CouplingEnhancedMode?: boolean;
  CrossCouplingToAdjust: number;
  CrossCouplingToAdjustN?: number;
  SlowlyOpening: number;
  KneeVoltage?: number;
  DclkNumPerScanRegPart: number;
  EnergySavingMode?: number;
  EnableToRemoveBadPoints?: boolean;
  Gain: number;
  GclkFreqP: number;
  GclkFreqM: number;
  GclkFreqN: number;
  Group_Num: number;
  GclkNum: number;
  RegValue: number[];
  IsAdvancedMode?: boolean;
  FirstRegValue: number;
  SecondRegValue: number;
  ThreeRegValue: number;
  FourRegValue: number;
  FiveRegValue: number;
  SixRegValue: number;
  SevenRegValue: number;
  EightRegValue: number;
  NineRegValue: number;
  TenRegValue: number;
  ElevenRegValue: number;
  TwelveRegValue: number;
  ThirteenRegValue: number;
  ForteenRegValue: number;
  FifteenRegValue: number;
  SixteenRegValue: number;
  SeveteenRegValue: number;
  EighteenRegValue: number;
  NineteenRegValue: number;
  TwentyRegValue: number;
  TwentyOneRegValue: number;
  TwentyTwoRegValue: number;
  TwentyThreeRegValue: number;
  TwentyFourRegValue: number;
  TwentyFiveRegValue: number;
  TwentySixRegValue: number;
  TwentySevenRegValue: number;
  TwentyEightRegValue: number;
  TwentyNineRegValue: number;
  ThirtyRegValue: number;
  ThirtyOneRegValue: number;
  ThirtyTwoRegValue: number;
  ThirtyThreeRegValue: number;
  ThirtyFourRegValue: number;
  ThirtyFiveRegValue: number;
  ThirtySixRegValue: number;
  ThirtySevenRegValue: number;
  ThirtyEightRegValue: number;
  ThirtyNineRegValue: number;
  FortyRegValue: number;
  FortyOneRegValue: number;
  FortyTwoRegValue: number;
  FortyThreeRegValue: number;
  FortyFourRegValue: number;
  FortyFiveRegValue: number;
  FortySixRegValue: number;
  FortySevenRegValue: number;
}
export interface ChipICND2055ExtendProperty extends ChipICND2055ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2055ExtendProperty';
}
export interface ChipICND2055ExtendPropertyEncoded extends ChipICND2055ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2055ExtendProperty';
}
