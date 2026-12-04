import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipDP3265SeriesExtendProperty } from './ChipDP3265SeriesExtendProperty'; // import
export const ChipDP3265SeriesRGBVExtendPropertyBase = t.intersection(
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
export const ChipDP3265SeriesRGBVExtendProperty = t.intersection(
  [
    ChipDP3265SeriesRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3265SeriesRGBVExtendProperty') }),
  ],
  'ChipDP3265SeriesRGBVExtendProperty',
);
export interface ChipDP3265SeriesRGBVExtendProperty extends t.TypeOf<
  typeof ChipDP3265SeriesRGBVExtendProperty
> {
  RedProperty?: ChipDP3265SeriesExtendProperty;
  GreenProperty?: ChipDP3265SeriesExtendProperty;
  BlueProperty?: ChipDP3265SeriesExtendProperty;
  VRedProperty?: ChipDP3265SeriesExtendProperty;
}
