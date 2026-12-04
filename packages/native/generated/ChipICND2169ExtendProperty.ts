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
      RegLength: common.Int32_48, // #5004
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #5008
      ShadowEliminationLevel: common.UInt8, // #5010
      ShadowEliminationTime: common.UInt8, // #5022
      TheFirstSweepDarkCompensation: common.UInt8, // #5034
      TheFirstLine: common.Bool, // #5047
      TheFirstLineSlantsDarkCompensationTuning: common.UInt8, // #5059
      TheFirstLineSlantsDarkCompensationTime: common.UInt8, // #5071
      LowAshColorCompensation: common.UInt8, // #5083
      CouplingToAdjust: common.UInt8, // #5096
      EnableCouplingToAdjust: common.Bool, // #5108
      EnableCoupling: common.Bool, // #5120
      Gradientoptimization: common.Bool, // #5132
      CouplingEnhancedMode: common.Bool, // #5144
      CouplingEnhanced: common.Bool, // #5156
      SlowOpen: common.UInt8, // #5168
      CrossCouplingToAdjust: common.UInt8, // #5183
      KneeVoltage: common.UInt8, // #5195
      Gain: common.UInt16, // #5207
      ScanType, // #5219
      LowAshUniformity: common.UInt8, // #5245
      RefreshTheNumberOfClusters: common.UInt16, // #5269
      SubFields: common.UInt8, // #5281
      GclkNumber: common.Int32, // #5293
      DisplayMode: common.UInt8, // #5305
      Lasbsabled: common.Bool, // #5317
      LasbsableEn: common.Bool, // #5329
      LevelOne: common.UInt8, // #5341
      LevelTwo: common.UInt8, // #5353
      LevelThree: common.UInt8, // #5365
      EnergySavingMode: common.UInt8, // #5377
      EnableToRemoveBadPoints: common.Bool, // #5403
      GclkFreqP: common.UInt8, // #5415
      GclkFreqM: common.UInt8, // #5427
      GclkFreqN: common.UInt8, // #5440
      TestGainEn: common.Bool, // #5452
      RInterMode: common.Bool, // #5467
      InterMode: common.UInt8,
    }),
  ],
  'ChipICND2169ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2169ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2169.decompiled.cs:5003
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
