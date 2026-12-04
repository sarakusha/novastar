import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipDP3265SeriesExtendProperty,
  ChipDP3265SeriesExtendPropertyEncoded,
} from './ChipDP3265SeriesExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3265SeriesRGBVExtendPropertyBase: t.Type<
  ChipDP3265SeriesRGBVExtendPropertyBase,
  ChipDP3265SeriesRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      AsynchronousRefresh: common.Int32_64, // #5359
      AsynchronousMaxRefresh: common.Int32_256, // #5361
      LowGrayHighRefresh: common.Int32_64, // #5427
      GammaStepSize: common.UInt8_1, // #5439
      GammaMaxRatio: common.Numeric_1,
    }),
    t.partial({
      RedProperty: ChipDP3265SeriesExtendProperty, // #5316
      GreenProperty: ChipDP3265SeriesExtendProperty, // #5318
      BlueProperty: ChipDP3265SeriesExtendProperty, // #5320
      VRedProperty: ChipDP3265SeriesExtendProperty, // #5322
      SpecialRegisterAddr: common.UInt32, // #5328
      IsUseNewModule: common.Bool, // #5330
      ChipLibVersion: common.UInt8, // #5332
      ScanType: common.UInt8, // #5334
      DisplayRefreshRate: common.UInt16, // #5363
      LowGrayHighRefreshMax: common.Int32, // #5365
      LineGraydepth: common.UInt16, // #5367
      GclkFrequencyCoefficient: common.UInt8, // #5379
      HighGrayIndependentRefresh: common.UInt8, // #5391
      BlackScreenDynamicConserveEnergy: common.UInt8, // #5403
      RemoveBadPoints: common.Bool, // #5415
      IsGammaDllMode: common.Bool, // #5441
      IsAdvancedMode: common.Bool, // #5443
      FourthDataLen: common.Int32, // #5455
      FourthStartIndex: common.Int32, // #5457
      FourthRegisterAddr: common.Int32, // #5459
      SpecialDataLen: common.Int32, // #5461
      SepcialRegisterAddr: common.UInt32, // #5463
      RomoveBadPointsRedGain: common.Int32, // #5517
      RomoveBadPointsGreenGain: common.Int32, // #5519
      RomoveBadPointsBlueGain: common.Int32, // #5521
      RomoveBadPointsVRedGain: common.Int32,
    }),
  ],
  'ChipDP3265SeriesRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3265SeriesRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3265Series.decompiled.cs:5315
 */
export const ChipDP3265SeriesRGBVExtendProperty: t.Type<
  ChipDP3265SeriesRGBVExtendProperty,
  ChipDP3265SeriesRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3265SeriesRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3265SeriesRGBVExtendProperty') }),
  ],
  'ChipDP3265SeriesRGBVExtendProperty',
);
export interface ChipDP3265SeriesRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipDP3265SeriesExtendProperty;
  GreenProperty?: ChipDP3265SeriesExtendProperty;
  BlueProperty?: ChipDP3265SeriesExtendProperty;
  VRedProperty?: ChipDP3265SeriesExtendProperty;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  DisplayRefreshRate?: number;
  AsynchronousRefresh: number;
  AsynchronousMaxRefresh: number;
  LowGrayHighRefresh: number;
  LowGrayHighRefreshMax?: number;
  LineGraydepth?: number;
  GclkFrequencyCoefficient?: number;
  HighGrayIndependentRefresh?: number;
  BlackScreenDynamicConserveEnergy?: number;
  RemoveBadPoints?: boolean;
  IsGammaDllMode?: boolean;
  GammaStepSize: number;
  GammaMaxRatio: number;
  IsAdvancedMode?: boolean;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  SpecialDataLen?: number;
  SepcialRegisterAddr?: number;
  RomoveBadPointsRedGain?: number;
  RomoveBadPointsGreenGain?: number;
  RomoveBadPointsBlueGain?: number;
  RomoveBadPointsVRedGain?: number;
}
export interface ChipDP3265SeriesRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipDP3265SeriesExtendPropertyEncoded;
  GreenProperty?: ChipDP3265SeriesExtendPropertyEncoded;
  BlueProperty?: ChipDP3265SeriesExtendPropertyEncoded;
  VRedProperty?: ChipDP3265SeriesExtendPropertyEncoded;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  DisplayRefreshRate?: number;
  AsynchronousRefresh: number;
  AsynchronousMaxRefresh: number;
  LowGrayHighRefresh: number;
  LowGrayHighRefreshMax?: number;
  LineGraydepth?: number;
  GclkFrequencyCoefficient?: number;
  HighGrayIndependentRefresh?: number;
  BlackScreenDynamicConserveEnergy?: number;
  RemoveBadPoints?: boolean;
  IsGammaDllMode?: boolean;
  GammaStepSize: number;
  GammaMaxRatio: number;
  IsAdvancedMode?: boolean;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  SpecialDataLen?: number;
  SepcialRegisterAddr?: number;
  RomoveBadPointsRedGain?: number;
  RomoveBadPointsGreenGain?: number;
  RomoveBadPointsBlueGain?: number;
  RomoveBadPointsVRedGain?: number;
}
export interface ChipDP3265SeriesRGBVExtendProperty extends ChipDP3265SeriesRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3265SeriesRGBVExtendProperty';
}
export interface ChipDP3265SeriesRGBVExtendPropertyEncoded extends ChipDP3265SeriesRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3265SeriesRGBVExtendProperty';
}
