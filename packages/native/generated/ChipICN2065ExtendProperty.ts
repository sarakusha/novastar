import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
export const ChipICN2065ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      ScanType: common.withDefault(ScanType, 'Scan_32'), // #51444
      RefreshTheNumberOfClusters: common.UInt8_31, // #51462
      SubFields: common.UInt8_4, // #51503
      ShadowEliminationLevel: common.UInt8_29, // #51528
      ShadowEliminationTime: common.UInt8_1, // #51550
      LowAshUniformity: common.UInt8_2, // #51572
      TheFirstSweepDarkCompensation: common.UInt8_8, // #51651
      TheFirstLineSlantsDarkCompensationTime: common.UInt8_4, // #51695
      CouplingToAdjust: common.UInt8_8, // #51757
      CrossCouplingToAdjust: common.UInt8_1, // #51797
      SlowlyOpening: common.UInt8_1, // #51831
      DclkNumPerScanRegPart: common.Int32_77, // #51887
      Gain: common.UInt16_185, // #51905
      GclkFreqP: common.UInt8_12, // #51923
      GclkFreqM: common.UInt8_3, // #51945
      GclkFreqN: common.UInt8_2, // #51967
      Group_Num: common.UInt8_32, // #51989
      GclkNum: common.UInt16_128, // #52011
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #52061
      FirstRegValue: common.UInt16_85, // #52074
      SecondRegValue: common.UInt16_341, // #52092
      ThreeRegValue: common.UInt16_543, // #52110
      FourRegValue: common.UInt16_799, // #52128
      FiveRegValue: common.UInt16_1027, // #52147
      SixRegValue: common.UInt16_1292, // #52166
      SevenRegValue: common.UInt16_1538, // #52185
      EightRegValue: common.UInt16_1824, // #52204
      NineRegValue: common.UInt16_2080, // #52223
      TenRegValue: common.UInt16_2312, // #52242
      ElevenRegValue: common.UInt16_2568, // #52260
      TwelveRegValue: common.UInt16_2944, // #52278
      ThirteenRegValue: common.UInt16_3073, // #52296
      ForteenRegValue: common.UInt16_3329, // #52315
      FifteenRegValue: common.UInt16_3588, // #52334
      SixteenRegValue: common.UInt16_3841, // #52353
      SeveteenRegValue: common.UInt16_4226, // #52372
      EighteenRegValue: common.UInt16_4385, // #52391
      NineteenRegValue: common.UInt16_4609, // #52409
      TwentyRegValue: common.withDefault(common.UInt16, 4864), // #52427
      TwentyOneRegValue: common.UInt16_5120, // #52446
      TwentyTwoRegValue: common.UInt16_5376, // #52464
      TwentyThreeRegValue: common.UInt16_5632, // #52482
      TwentyFourRegValue: common.UInt16_6128, // #52501
      TwentyFiveRegValue: common.UInt16_6175, // #52519
      TwentySixRegValue: common.UInt16_6400, // #52538
      TwentySevenRegValue: common.UInt16_6687, // #52557
      TwentyEightRegValue: common.UInt16_6928, // #52575
      TwentyNineRegValue: common.UInt16_7376, // #52593
      ThirtyRegValue: common.UInt16_7434, // #52612
      ThirtyOneRegValue: common.UInt16_7746, // #52631
      ThirtyTwoRegValue: common.UInt16_7940, // #52650
      ThirtyThreeRegValue: common.UInt16_8200, // #52669
      ThirtyFourRegValue: common.UInt16_8449, // #52689
      ThirtyFiveRegValue: common.UInt16_8732, // #52707
      ThirtySixRegValue: common.UInt16_28672, // #52725
      ThirtySevenRegValue: common.UInt16_28928, // #52743
      ThirtyEightRegValue: common.UInt16_29184, // #52761
      ThirtyNineRegValue: common.UInt16_29440, // #52779
      FortyRegValue: common.UInt16_29696, // #52797
      FortyOneRegValue: common.UInt16_61440, // #52815
      FortyTwoRegValue: common.UInt16_61696, // #52833
      FortyThreeRegValue: common.UInt16_61952, // #52851
      FortyFourRegValue: common.UInt16_62208, // #52869
      FortyFiveRegValue: common.UInt16_62464, // #52887
      FortySixRegValue: common.UInt16_62720, // #52905
      FortySevenRegValue: common.UInt16_8960,
    }),
    t.partial({
      DisplayMode: common.UInt8, // #51594
      FineTuningTheFirstSweepDarkCompensationEnable: common.Bool, // #51633
      FineTuningTheFirstSweepDarkCompensation: common.UInt8, // #51673
      LowAshColorCompensation: common.UInt8, // #51717
      EnableCouplingToAdjust: common.Bool, // #51739
      CouplingEnhancedMode: common.Bool, // #51775
      CrossCouplingToAdjustN: common.UInt8, // #51813
      KneeVoltage: common.UInt8, // #51849
      EnergySavingMode: common.UInt8, // #51865
      EnableToRemoveBadPoints: common.Bool, // #52035
      IsAdvancedMode: common.Bool,
    }),
  ],
  'ChipICN2065ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICN2065ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:51280
 */
export const ChipICN2065ExtendProperty = t.intersection(
  [
    ChipICN2065ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICN2065ExtendProperty') }),
  ],
  'ChipICN2065ExtendProperty',
);
export interface ChipICN2065ExtendProperty extends t.TypeOf<typeof ChipICN2065ExtendProperty> {
  ScanType: ScanTypeEnum;
}
