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
      AsynchronousRefresh: common.Int32_64, // #5356
      AsynchronousMaxRefresh: common.Int32_256, // #5358
      LowGrayHighRefresh: common.Int32_64, // #5424
      GammaStepSize: common.UInt8_1, // #5436
      GammaMaxRatio: common.Numeric_1,
    }),
    t.partial({
      RedProperty: ChipDP3265SeriesExtendProperty, // #5313
      GreenProperty: ChipDP3265SeriesExtendProperty, // #5315
      BlueProperty: ChipDP3265SeriesExtendProperty, // #5317
      VRedProperty: ChipDP3265SeriesExtendProperty, // #5319
      SpecialRegisterAddr: common.UInt32, // #5325
      IsUseNewModule: common.Bool, // #5327
      ChipLibVersion: common.UInt8, // #5329
      ScanType: common.UInt8, // #5331
      DisplayRefreshRate: common.UInt16, // #5360
      LowGrayHighRefreshMax: common.Int32, // #5362
      LineGraydepth: common.UInt16, // #5364
      GclkFrequencyCoefficient: common.UInt8, // #5376
      HighGrayIndependentRefresh: common.UInt8, // #5388
      BlackScreenDynamicConserveEnergy: common.UInt8, // #5400
      RemoveBadPoints: common.Bool, // #5412
      IsGammaDllMode: common.Bool, // #5438
      IsAdvancedMode: common.Bool, // #5440
      FourthDataLen: common.Int32, // #5452
      FourthStartIndex: common.Int32, // #5454
      FourthRegisterAddr: common.Int32, // #5456
      SpecialDataLen: common.Int32, // #5458
      SepcialRegisterAddr: common.UInt32, // #5460
      RomoveBadPointsRedGain: common.Int32, // #5514
      RomoveBadPointsGreenGain: common.Int32, // #5516
      RomoveBadPointsBlueGain: common.Int32, // #5518
      RomoveBadPointsVRedGain: common.Int32,
    }),
  ],
  'ChipDP3265SeriesRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3265SeriesRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3265Series.decompiled.cs:5310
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
