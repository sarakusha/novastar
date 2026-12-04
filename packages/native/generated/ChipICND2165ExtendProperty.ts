import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
export const ChipICND2165ExtendPropertyBase = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2165.decompiled.cs:4680
 */
export const ChipICND2165ExtendProperty = t.intersection(
  [
    ChipICND2165ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2165ExtendProperty') }),
  ],
  'ChipICND2165ExtendProperty',
);
export interface ChipICND2165ExtendProperty extends t.TypeOf<typeof ChipICND2165ExtendProperty> {
  ScanType?: ScanTypeEnum;
  CurrentDecode?: DecodeTypeEnum;
}
