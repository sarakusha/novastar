import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipDP3368ExtendProperty,
  ChipDP3368ExtendPropertyEncoded,
} from './ChipDP3368ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3368RGBVExtendPropertyBase: t.Type<
  ChipDP3368RGBVExtendPropertyBase,
  ChipDP3368RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      AsynchronousRefresh: common.Int32_32, // #4370
      AsynchronousMaxRefresh: common.Int32_64, // #4434
      GammaStepSize: common.UInt8_1, // #4447
      GammaMaxRatio: common.Numeric_1, // #4471
      RemoveBadPointsRedGain: common.Int32_191, // #4525
      RemoveBadPointsGreenGain: common.Int32_191, // #4527
      RemoveBadPointsBlueGain: common.Int32_191,
    }),
    t.partial({
      RedProperty: ChipDP3368ExtendProperty, // #4328
      GreenProperty: ChipDP3368ExtendProperty, // #4330
      BlueProperty: ChipDP3368ExtendProperty, // #4332
      VRedProperty: ChipDP3368ExtendProperty, // #4334
      SpecialRegisterAddr: common.UInt32, // #4340
      IsUseNewModule: common.Bool, // #4342
      ChipLibVersion: common.UInt8, // #4344
      ScanType: common.UInt8, // #4346
      DisplayRefreshRate: common.UInt8, // #4372
      LineGraydepth: common.UInt16, // #4374
      GclkFrequencyCoefficient: common.UInt8, // #4386
      HighGrayIndependentRefresh: common.UInt8, // #4398
      BlackScreenDynamicConserveEnergy: common.UInt8, // #4410
      RemoveBadPoints: common.Bool, // #4422
      IsGammaDllMode: common.Bool, // #4449
      IsAdvancedMode: common.Bool, // #4451
      FourthDataLen: common.Int32, // #4463
      FourthStartIndex: common.Int32, // #4465
      FourthRegisterAddr: common.Int32, // #4467
      SpecialDataLen: common.Int32, // #4469
      SepcialRegisterAddr: common.UInt32, // #4529
      RomoveBadPointsVRedGain: common.Int32,
    }),
  ],
  'ChipDP3368RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3368RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3368.decompiled.cs:4325
 */
export const ChipDP3368RGBVExtendProperty: t.Type<
  ChipDP3368RGBVExtendProperty,
  ChipDP3368RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3368RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3368RGBVExtendProperty') }),
  ],
  'ChipDP3368RGBVExtendProperty',
);
export interface ChipDP3368RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipDP3368ExtendProperty;
  GreenProperty?: ChipDP3368ExtendProperty;
  BlueProperty?: ChipDP3368ExtendProperty;
  VRedProperty?: ChipDP3368ExtendProperty;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  DisplayRefreshRate?: number;
  AsynchronousRefresh: number;
  AsynchronousMaxRefresh: number;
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
  RemoveBadPointsRedGain: number;
  RemoveBadPointsGreenGain: number;
  RemoveBadPointsBlueGain: number;
  RomoveBadPointsVRedGain?: number;
}
export interface ChipDP3368RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipDP3368ExtendPropertyEncoded;
  GreenProperty?: ChipDP3368ExtendPropertyEncoded;
  BlueProperty?: ChipDP3368ExtendPropertyEncoded;
  VRedProperty?: ChipDP3368ExtendPropertyEncoded;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  DisplayRefreshRate?: number;
  AsynchronousRefresh: number;
  AsynchronousMaxRefresh: number;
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
  RemoveBadPointsRedGain: number;
  RemoveBadPointsGreenGain: number;
  RemoveBadPointsBlueGain: number;
  RomoveBadPointsVRedGain?: number;
}
export interface ChipDP3368RGBVExtendProperty extends ChipDP3368RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3368RGBVExtendProperty';
}
export interface ChipDP3368RGBVExtendPropertyEncoded extends ChipDP3368RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3368RGBVExtendProperty';
}
