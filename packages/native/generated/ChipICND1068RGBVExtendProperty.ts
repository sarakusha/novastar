import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipICND1068ExtendProperty } from './ChipICND1068ExtendProperty'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
export const ChipICND1068RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_48, // #567
      RegBadPointLength: common.Int32_12,
    }),
    t.partial({
      RedProperty: ChipICND1068ExtendProperty, // #559
      BlueProperty: ChipICND1068ExtendProperty, // #561
      GreenProperty: ChipICND1068ExtendProperty, // #563
      VRedProperty: ChipICND1068ExtendProperty, // #569
      IsUseNewModule: common.Bool, // #573
      ChipLibVersion: common.UInt8, // #575
      RefNumPerVs: common.UInt16, // #577
      ScanType, // #605
      LowGrayUniformity: common.UInt8, // #624
      RemoveBadPointsEnabled: common.Bool, // #638
      CurrentVerifiCationMode: common.Bool, // #652
      GclkFreqP: common.UInt8, // #667
      GclkFreqM: common.UInt8, // #682
      GclkFreqN: common.UInt8, // #697
      IsAdvancedMode: common.Bool, // #712
      GclkNumberEn: common.Bool, // #724
      FractionalFrequencyProEn: common.Bool, // #736
      LowGrayRefHighModeEn: common.UInt8, // #751
      TakePhotoHoriGrainOptimize: common.UInt8, // #766
      SlowSpeedOpenEnhanceMode: common.UInt8, // #781
      InflectionPointVoltageEnhanceMode: common.UInt8, // #796
      SpecialDataLen: common.Int32, // #811
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipICND1068RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND1068RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND1068.decompiled.cs:556
 */
export const ChipICND1068RGBVExtendProperty = t.intersection(
  [
    ChipICND1068RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND1068RGBVExtendProperty') }),
  ],
  'ChipICND1068RGBVExtendProperty',
);
export interface ChipICND1068RGBVExtendProperty extends t.TypeOf<
  typeof ChipICND1068RGBVExtendProperty
> {
  RedProperty?: ChipICND1068ExtendProperty;
  BlueProperty?: ChipICND1068ExtendProperty;
  GreenProperty?: ChipICND1068ExtendProperty;
  VRedProperty?: ChipICND1068ExtendProperty;
  ScanType?: ScanTypeEnum;
}
