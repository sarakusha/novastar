import * as t from 'io-ts';
import * as common from '../lib/common';
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2169ExtendPropertyBase: t.Type<
  ChipICND2169ExtendPropertyBase,
  ChipICND2169ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegLength: common.Int32_48, // #5035
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #5039
      ShadowEliminationLevel: common.UInt8, // #5041
      ShadowEliminationTime: common.UInt8, // #5053
      TheFirstSweepDarkCompensation: common.UInt8, // #5065
      TheFirstLine: common.Bool, // #5078
      TheFirstLineSlantsDarkCompensationTuning: common.UInt8, // #5090
      TheFirstLineSlantsDarkCompensationTime: common.UInt8, // #5102
      LowAshColorCompensation: common.UInt8, // #5114
      CouplingToAdjust: common.UInt8, // #5127
      EnableCouplingToAdjust: common.Bool, // #5139
      EnableCoupling: common.Bool, // #5151
      Gradientoptimization: common.Bool, // #5163
      CouplingEnhancedMode: common.Bool, // #5175
      CouplingEnhanced: common.Bool, // #5187
      SlowOpen: common.UInt8, // #5199
      CrossCouplingToAdjust: common.UInt8, // #5214
      KneeVoltage: common.UInt8, // #5226
      Gain: common.UInt16, // #5238
      ScanType, // #5250
      LowAshUniformity: common.UInt8, // #5276
      RefreshTheNumberOfClusters: common.UInt16, // #5300
      SubFields: common.UInt8, // #5312
      GclkNumber: common.Int32, // #5324
      DisplayMode: common.UInt8, // #5336
      Lasbsabled: common.Bool, // #5348
      LasbsableEn: common.Bool, // #5360
      LevelOne: common.UInt8, // #5372
      LevelTwo: common.UInt8, // #5384
      LevelThree: common.UInt8, // #5396
      EnergySavingMode: common.UInt8, // #5408
      EnableToRemoveBadPoints: common.Bool, // #5434
      GclkFreqP: common.UInt8, // #5446
      GclkFreqM: common.UInt8, // #5458
      GclkFreqN: common.UInt8, // #5471
      TestGainEn: common.Bool, // #5483
      RInterMode: common.Bool, // #5498
      InterMode: common.UInt8,
    }),
  ],
  'ChipICND2169ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2169ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2169.decompiled.cs:5032
 */
export const ChipICND2169ExtendProperty: t.Type<
  ChipICND2169ExtendProperty,
  ChipICND2169ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2169ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2169ExtendProperty') }),
  ],
  'ChipICND2169ExtendProperty',
);
export interface ChipICND2169ExtendPropertyBase extends ChipBaseExtendPropey {
  RegLength: number;
  RegValue: number[];
  IsUseNewModule?: boolean;
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  TheFirstSweepDarkCompensation?: number;
  TheFirstLine?: boolean;
  TheFirstLineSlantsDarkCompensationTuning?: number;
  TheFirstLineSlantsDarkCompensationTime?: number;
  LowAshColorCompensation?: number;
  CouplingToAdjust?: number;
  EnableCouplingToAdjust?: boolean;
  EnableCoupling?: boolean;
  Gradientoptimization?: boolean;
  CouplingEnhancedMode?: boolean;
  CouplingEnhanced?: boolean;
  SlowOpen?: number;
  CrossCouplingToAdjust?: number;
  KneeVoltage?: number;
  Gain?: number;
  ScanType?: ScanTypeEnum;
  LowAshUniformity?: number;
  RefreshTheNumberOfClusters?: number;
  SubFields?: number;
  GclkNumber?: number;
  DisplayMode?: number;
  Lasbsabled?: boolean;
  LasbsableEn?: boolean;
  LevelOne?: number;
  LevelTwo?: number;
  LevelThree?: number;
  EnergySavingMode?: number;
  EnableToRemoveBadPoints?: boolean;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  TestGainEn?: boolean;
  RInterMode?: boolean;
  InterMode?: number;
}
export interface ChipICND2169ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegLength: number;
  RegValue: number[];
  IsUseNewModule?: boolean;
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  TheFirstSweepDarkCompensation?: number;
  TheFirstLine?: boolean;
  TheFirstLineSlantsDarkCompensationTuning?: number;
  TheFirstLineSlantsDarkCompensationTime?: number;
  LowAshColorCompensation?: number;
  CouplingToAdjust?: number;
  EnableCouplingToAdjust?: boolean;
  EnableCoupling?: boolean;
  Gradientoptimization?: boolean;
  CouplingEnhancedMode?: boolean;
  CouplingEnhanced?: boolean;
  SlowOpen?: number;
  CrossCouplingToAdjust?: number;
  KneeVoltage?: number;
  Gain?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  LowAshUniformity?: number;
  RefreshTheNumberOfClusters?: number;
  SubFields?: number;
  GclkNumber?: number;
  DisplayMode?: number;
  Lasbsabled?: boolean;
  LasbsableEn?: boolean;
  LevelOne?: number;
  LevelTwo?: number;
  LevelThree?: number;
  EnergySavingMode?: number;
  EnableToRemoveBadPoints?: boolean;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  TestGainEn?: boolean;
  RInterMode?: boolean;
  InterMode?: number;
}
export interface ChipICND2169ExtendProperty extends ChipICND2169ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2169ExtendProperty';
}
export interface ChipICND2169ExtendPropertyEncoded extends ChipICND2169ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2169ExtendProperty';
}
