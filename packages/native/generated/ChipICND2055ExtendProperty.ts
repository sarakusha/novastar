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
      ScanType: common.withDefault(ScanType, 'Scan_32'), // #51074
      RefreshTheNumberOfClusters: common.UInt8_31, // #51092
      SubFields: common.UInt8_4, // #51133
      ShadowEliminationLevel: common.UInt8_29, // #51158
      ShadowEliminationTime: common.UInt8_1, // #51180
      LowAshUniformity: common.UInt8_2, // #51202
      TheFirstSweepDarkCompensation: common.UInt8_8, // #51281
      TheFirstLineSlantsDarkCompensationTime: common.UInt8_4, // #51325
      CouplingToAdjust: common.UInt8_8, // #51387
      CrossCouplingToAdjust: common.UInt8_1, // #51427
      SlowlyOpening: common.UInt8_1, // #51461
      DclkNumPerScanRegPart: common.Int32_77, // #51518
      Gain: common.UInt16_185, // #51536
      GclkFreqP: common.UInt8_12, // #51554
      GclkFreqM: common.UInt8_3, // #51576
      GclkFreqN: common.UInt8_2, // #51598
      Group_Num: common.UInt8_32, // #51620
      GclkNum: common.UInt16_128, // #51646
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #51696
      FirstRegValue: common.UInt16_85, // #51709
      SecondRegValue: common.UInt16_341, // #51728
      ThreeRegValue: common.UInt16_543, // #51747
      FourRegValue: common.UInt16_799, // #51766
      FiveRegValue: common.UInt16_1027, // #51786
      SixRegValue: common.UInt16_1292, // #51806
      SevenRegValue: common.UInt16_1538, // #51826
      EightRegValue: common.UInt16_1824, // #51846
      NineRegValue: common.UInt16_2080, // #51866
      TenRegValue: common.UInt16_2312, // #51886
      ElevenRegValue: common.UInt16_2568, // #51905
      TwelveRegValue: common.UInt16_2944, // #51924
      ThirteenRegValue: common.UInt16_3073, // #51943
      ForteenRegValue: common.UInt16_3329, // #51963
      FifteenRegValue: common.UInt16_3588, // #51983
      SixteenRegValue: common.UInt16_3841, // #52003
      SeveteenRegValue: common.UInt16_4226, // #52023
      EighteenRegValue: common.UInt16_4385, // #52043
      NineteenRegValue: common.UInt16_4609, // #52062
      TwentyRegValue: common.withDefault(common.UInt16, 4872), // #52081
      TwentyOneRegValue: common.UInt16_5120, // #52101
      TwentyTwoRegValue: common.UInt16_5376, // #52120
      TwentyThreeRegValue: common.UInt16_5632, // #52139
      TwentyFourRegValue: common.UInt16_6128, // #52159
      TwentyFiveRegValue: common.UInt16_6175, // #52178
      TwentySixRegValue: common.UInt16_6400, // #52198
      TwentySevenRegValue: common.UInt16_6687, // #52218
      TwentyEightRegValue: common.UInt16_6928, // #52237
      TwentyNineRegValue: common.UInt16_7376, // #52256
      ThirtyRegValue: common.UInt16_7434, // #52276
      ThirtyOneRegValue: common.UInt16_7746, // #52296
      ThirtyTwoRegValue: common.UInt16_7940, // #52316
      ThirtyThreeRegValue: common.UInt16_8200, // #52336
      ThirtyFourRegValue: common.UInt16_8449, // #52357
      ThirtyFiveRegValue: common.UInt16_8732, // #52376
      ThirtySixRegValue: common.UInt16_28672, // #52395
      ThirtySevenRegValue: common.UInt16_28928, // #52414
      ThirtyEightRegValue: common.UInt16_29184, // #52433
      ThirtyNineRegValue: common.UInt16_29440, // #52452
      FortyRegValue: common.UInt16_29696, // #52471
      FortyOneRegValue: common.UInt16_61440, // #52490
      FortyTwoRegValue: common.UInt16_61696, // #52509
      FortyThreeRegValue: common.UInt16_61952, // #52528
      FortyFourRegValue: common.UInt16_62208, // #52547
      FortyFiveRegValue: common.UInt16_62464, // #52566
      FortySixRegValue: common.UInt16_62720, // #52585
      FortySevenRegValue: common.UInt16_8960,
    }),
    t.partial({
      DisplayMode: common.UInt8, // #51224
      FineTuningTheFirstSweepDarkCompensationEnable: common.Bool, // #51263
      FineTuningTheFirstSweepDarkCompensation: common.UInt8, // #51303
      LowAshColorCompensation: common.UInt8, // #51347
      EnableCouplingToAdjust: common.Bool, // #51369
      CouplingEnhancedMode: common.Bool, // #51405
      CrossCouplingToAdjustN: common.UInt8, // #51443
      KneeVoltage: common.UInt8, // #51479
      EnergySavingMode: common.UInt8, // #51496
      EnableToRemoveBadPoints: common.Bool, // #51670
      IsAdvancedMode: common.Bool,
    }),
  ],
  'ChipICND2055ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2055ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:50911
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
