import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipDP3254ExtendProperty,
  ChipDP3254ExtendPropertyEncoded,
} from './ChipDP3254ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3254RGBVExtendPropertyBase: t.Type<
  ChipDP3254RGBVExtendPropertyBase,
  ChipDP3254RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue300: common.XMLArray(common.UInt16, 'ushort'), // #4373
      AsynchronousRefresh: common.Int32_64, // #4386
      AsynchronousMaxRefresh: common.Int32_128, // #4462
      GammaStepSize: common.UInt8_1, // #4474
      GammaMaxRatio: common.Numeric_1,
    }),
    t.partial({
      RedProperty: ChipDP3254ExtendProperty, // #4329
      GreenProperty: ChipDP3254ExtendProperty, // #4331
      BlueProperty: ChipDP3254ExtendProperty, // #4333
      VRedProperty: ChipDP3254ExtendProperty, // #4337
      SpecialRegisterAddr: common.UInt32, // #4355
      IsUseNewModule: common.Bool, // #4357
      ChipLibVersion: common.UInt8, // #4359
      ScanType: common.UInt8, // #4361
      DisplayRefreshRate: common.UInt16, // #4388
      LineGraydepth: common.UInt16, // #4390
      GclkFrequencyCoefficient: common.UInt8, // #4402
      HighGrayIndependentRefresh: common.UInt8, // #4414
      BlackScreenDynamicConserveEnergy: common.UInt8, // #4426
      IsExternalResistor: common.UInt8, // #4438
      RemoveBadPoints: common.Bool, // #4450
      IsGammaDllMode: common.Bool, // #4476
      IsAdvancedMode: common.Bool, // #4478
      IsOpenNoRes: common.Bool, // #4490
      WithourResistantRedGainOne: common.UInt8, // #4502
      WithourResistantGreenGainOne: common.UInt8, // #4514
      WithourResistantBlueGainOne: common.UInt8, // #4526
      FourthDataLen: common.Int32, // #4538
      FourthStartIndex: common.Int32, // #4540
      FourthRegisterAddr: common.Int32, // #4542
      SpecialDataLen: common.Int32, // #4544
      SepcialRegisterAddr: common.UInt32, // #4546
      RomoveBadPointsRedGain: common.Int32, // #4652
      RomoveBadPointsGreenGain: common.Int32, // #4654
      RomoveBadPointsBlueGain: common.Int32, // #4656
      RomoveBadPointsVRedGain: common.Int32,
    }),
  ],
  'ChipDP3254RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3254RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3254.decompiled.cs:4328
 */
export const ChipDP3254RGBVExtendProperty: t.Type<
  ChipDP3254RGBVExtendProperty,
  ChipDP3254RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3254RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3254RGBVExtendProperty') }),
  ],
  'ChipDP3254RGBVExtendProperty',
);
export interface ChipDP3254RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipDP3254ExtendProperty;
  GreenProperty?: ChipDP3254ExtendProperty;
  BlueProperty?: ChipDP3254ExtendProperty;
  VRedProperty?: ChipDP3254ExtendProperty;
  RegValue300: number[];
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
  IsExternalResistor?: number;
  RemoveBadPoints?: boolean;
  IsGammaDllMode?: boolean;
  GammaStepSize: number;
  GammaMaxRatio: number;
  IsAdvancedMode?: boolean;
  IsOpenNoRes?: boolean;
  WithourResistantRedGainOne?: number;
  WithourResistantGreenGainOne?: number;
  WithourResistantBlueGainOne?: number;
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
export interface ChipDP3254RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipDP3254ExtendPropertyEncoded;
  GreenProperty?: ChipDP3254ExtendPropertyEncoded;
  BlueProperty?: ChipDP3254ExtendPropertyEncoded;
  VRedProperty?: ChipDP3254ExtendPropertyEncoded;
  RegValue300: number[];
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
  IsExternalResistor?: number;
  RemoveBadPoints?: boolean;
  IsGammaDllMode?: boolean;
  GammaStepSize: number;
  GammaMaxRatio: number;
  IsAdvancedMode?: boolean;
  IsOpenNoRes?: boolean;
  WithourResistantRedGainOne?: number;
  WithourResistantGreenGainOne?: number;
  WithourResistantBlueGainOne?: number;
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
export interface ChipDP3254RGBVExtendProperty extends ChipDP3254RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3254RGBVExtendProperty';
}
export interface ChipDP3254RGBVExtendPropertyEncoded extends ChipDP3254RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3254RGBVExtendProperty';
}
