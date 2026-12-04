import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND1068ExtendProperty,
  ChipICND1068ExtendPropertyEncoded,
} from './ChipICND1068ExtendProperty'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND1068RGBVExtendPropertyBase: t.Type<
  ChipICND1068RGBVExtendPropertyBase,
  ChipICND1068RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
      IsPWMModeEnhanceEn: common.Bool, // #751
      LowGrayRefHighModeEn: common.UInt8, // #763
      TakePhotoHoriGrainOptimize: common.UInt8, // #778
      SlowSpeedOpenEnhanceMode: common.UInt8, // #793
      InflectionPointVoltageEnhanceMode: common.UInt8, // #808
      SpecialDataLen: common.Int32, // #823
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipICND1068RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND1068RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND1068.decompiled.cs:558
 */
export const ChipICND1068RGBVExtendProperty: t.Type<
  ChipICND1068RGBVExtendProperty,
  ChipICND1068RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND1068RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND1068RGBVExtendProperty') }),
  ],
  'ChipICND1068RGBVExtendProperty',
);
export interface ChipICND1068RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipICND1068ExtendProperty;
  BlueProperty?: ChipICND1068ExtendProperty;
  GreenProperty?: ChipICND1068ExtendProperty;
  VRedProperty?: ChipICND1068ExtendProperty;
  REG_LENGTH: number;
  RegBadPointLength: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RefNumPerVs?: number;
  ScanType?: ScanTypeEnum;
  LowGrayUniformity?: number;
  RemoveBadPointsEnabled?: boolean;
  CurrentVerifiCationMode?: boolean;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  IsAdvancedMode?: boolean;
  GclkNumberEn?: boolean;
  FractionalFrequencyProEn?: boolean;
  IsPWMModeEnhanceEn?: boolean;
  LowGrayRefHighModeEn?: number;
  TakePhotoHoriGrainOptimize?: number;
  SlowSpeedOpenEnhanceMode?: number;
  InflectionPointVoltageEnhanceMode?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipICND1068RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipICND1068ExtendPropertyEncoded;
  BlueProperty?: ChipICND1068ExtendPropertyEncoded;
  GreenProperty?: ChipICND1068ExtendPropertyEncoded;
  VRedProperty?: ChipICND1068ExtendPropertyEncoded;
  REG_LENGTH: number;
  RegBadPointLength: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RefNumPerVs?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  LowGrayUniformity?: number;
  RemoveBadPointsEnabled?: boolean;
  CurrentVerifiCationMode?: boolean;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  IsAdvancedMode?: boolean;
  GclkNumberEn?: boolean;
  FractionalFrequencyProEn?: boolean;
  IsPWMModeEnhanceEn?: boolean;
  LowGrayRefHighModeEn?: number;
  TakePhotoHoriGrainOptimize?: number;
  SlowSpeedOpenEnhanceMode?: number;
  InflectionPointVoltageEnhanceMode?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipICND1068RGBVExtendProperty extends ChipICND1068RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND1068RGBVExtendProperty';
}
export interface ChipICND1068RGBVExtendPropertyEncoded extends ChipICND1068RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND1068RGBVExtendProperty';
}
