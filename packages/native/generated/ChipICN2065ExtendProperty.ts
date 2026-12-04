import * as t from 'io-ts';
import * as common from '../lib/common';
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICN2065ExtendPropertyBase: t.Type<
  ChipICN2065ExtendPropertyBase,
  ChipICN2065ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      ScanType: common.withDefault(ScanType, 'Scan_32'), // #53835
      RefreshTheNumberOfClusters: common.UInt8_31, // #53853
      SubFields: common.UInt8_4, // #53894
      ShadowEliminationLevel: common.UInt8_29, // #53919
      ShadowEliminationTime: common.UInt8_1, // #53941
      LowAshUniformity: common.UInt8_2, // #53963
      TheFirstSweepDarkCompensation: common.UInt8_8, // #54042
      TheFirstLineSlantsDarkCompensationTime: common.UInt8_4, // #54086
      CouplingToAdjust: common.UInt8_8, // #54148
      CrossCouplingToAdjust: common.UInt8_1, // #54188
      SlowlyOpening: common.UInt8_1, // #54222
      DclkNumPerScanRegPart: common.Int32_77, // #54278
      Gain: common.UInt16_185, // #54296
      GclkFreqP: common.UInt8_12, // #54314
      GclkFreqM: common.UInt8_3, // #54336
      GclkFreqN: common.UInt8_2, // #54358
      Group_Num: common.UInt8_32, // #54380
      GclkNum: common.UInt16_128, // #54402
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #54452
      FirstRegValue: common.UInt16_85, // #54465
      SecondRegValue: common.UInt16_341, // #54483
      ThreeRegValue: common.UInt16_543, // #54501
      FourRegValue: common.UInt16_799, // #54519
      FiveRegValue: common.UInt16_1027, // #54538
      SixRegValue: common.UInt16_1292, // #54557
      SevenRegValue: common.UInt16_1538, // #54576
      EightRegValue: common.UInt16_1824, // #54595
      NineRegValue: common.UInt16_2080, // #54614
      TenRegValue: common.UInt16_2312, // #54633
      ElevenRegValue: common.UInt16_2568, // #54651
      TwelveRegValue: common.UInt16_2944, // #54669
      ThirteenRegValue: common.UInt16_3073, // #54687
      ForteenRegValue: common.UInt16_3329, // #54706
      FifteenRegValue: common.UInt16_3588, // #54725
      SixteenRegValue: common.UInt16_3841, // #54744
      SeveteenRegValue: common.UInt16_4226, // #54763
      EighteenRegValue: common.UInt16_4385, // #54782
      NineteenRegValue: common.UInt16_4609, // #54800
      TwentyRegValue: common.withDefault(common.UInt16, 4864), // #54818
      TwentyOneRegValue: common.UInt16_5120, // #54837
      TwentyTwoRegValue: common.UInt16_5376, // #54855
      TwentyThreeRegValue: common.UInt16_5632, // #54873
      TwentyFourRegValue: common.UInt16_6128, // #54892
      TwentyFiveRegValue: common.UInt16_6175, // #54910
      TwentySixRegValue: common.UInt16_6400, // #54929
      TwentySevenRegValue: common.UInt16_6687, // #54948
      TwentyEightRegValue: common.UInt16_6928, // #54966
      TwentyNineRegValue: common.UInt16_7376, // #54984
      ThirtyRegValue: common.UInt16_7434, // #55003
      ThirtyOneRegValue: common.UInt16_7746, // #55022
      ThirtyTwoRegValue: common.UInt16_7940, // #55041
      ThirtyThreeRegValue: common.UInt16_8200, // #55060
      ThirtyFourRegValue: common.UInt16_8449, // #55080
      ThirtyFiveRegValue: common.UInt16_8732, // #55098
      ThirtySixRegValue: common.UInt16_28672, // #55116
      ThirtySevenRegValue: common.UInt16_28928, // #55134
      ThirtyEightRegValue: common.UInt16_29184, // #55152
      ThirtyNineRegValue: common.UInt16_29440, // #55170
      FortyRegValue: common.UInt16_29696, // #55188
      FortyOneRegValue: common.UInt16_61440, // #55206
      FortyTwoRegValue: common.UInt16_61696, // #55224
      FortyThreeRegValue: common.UInt16_61952, // #55242
      FortyFourRegValue: common.UInt16_62208, // #55260
      FortyFiveRegValue: common.UInt16_62464, // #55278
      FortySixRegValue: common.UInt16_62720, // #55296
      FortySevenRegValue: common.UInt16_8960,
    }),
    t.partial({
      DisplayMode: common.UInt8, // #53985
      FineTuningTheFirstSweepDarkCompensationEnable: common.Bool, // #54024
      FineTuningTheFirstSweepDarkCompensation: common.UInt8, // #54064
      LowAshColorCompensation: common.UInt8, // #54108
      EnableCouplingToAdjust: common.Bool, // #54130
      CouplingEnhancedMode: common.Bool, // #54166
      CrossCouplingToAdjustN: common.UInt8, // #54204
      KneeVoltage: common.UInt8, // #54240
      EnergySavingMode: common.UInt8, // #54256
      EnableToRemoveBadPoints: common.Bool, // #54426
      IsAdvancedMode: common.Bool,
    }),
  ],
  'ChipICN2065ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICN2065ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:53672
 */
export const ChipICN2065ExtendProperty: t.Type<
  ChipICN2065ExtendProperty,
  ChipICN2065ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICN2065ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICN2065ExtendProperty') }),
  ],
  'ChipICN2065ExtendProperty',
);
export interface ChipICN2065ExtendPropertyBase extends ChipBaseExtendPropey {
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
export interface ChipICN2065ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipICN2065ExtendProperty extends ChipICN2065ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICN2065ExtendProperty';
}
export interface ChipICN2065ExtendPropertyEncoded extends ChipICN2065ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICN2065ExtendProperty';
}
