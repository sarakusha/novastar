import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipDP3364SExtendProperty,
  ChipDP3364SExtendPropertyEncoded,
} from './ChipDP3364SExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3364SRGBVExtendPropertyBase: t.Type<
  ChipDP3364SRGBVExtendPropertyBase,
  ChipDP3364SRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      AsynchronousRefresh: common.Int32_64, // #4677
      AsynchronousMaxRefresh: common.Int32_128, // #4753
      GammaStepSize: common.UInt8_1, // #4765
      GammaMaxRatio: common.Numeric_1,
    }),
    t.partial({
      RedProperty: ChipDP3364SExtendProperty, // #4638
      GreenProperty: ChipDP3364SExtendProperty, // #4640
      BlueProperty: ChipDP3364SExtendProperty, // #4642
      VRedProperty: ChipDP3364SExtendProperty, // #4644
      SpecialRegisterAddr: common.UInt32, // #4646
      IsUseNewModule: common.Bool, // #4648
      ChipLibVersion: common.UInt8, // #4650
      ScanType: common.UInt8, // #4652
      DisplayRefreshRate: common.UInt16, // #4679
      LineGraydepth: common.UInt16, // #4681
      GclkFrequencyCoefficient: common.UInt8, // #4693
      HighGrayIndependentRefresh: common.UInt8, // #4705
      BlackScreenDynamicConserveEnergy: common.UInt8, // #4717
      IsExternalResistor: common.UInt8, // #4729
      RemoveBadPoints: common.Bool, // #4741
      IsGammaDllMode: common.Bool, // #4767
      IsAdvancedMode: common.Bool, // #4769
      IsOpenNoRes: common.Bool, // #4781
      WithourResistantRedGainOne: common.UInt8, // #4793
      WithourResistantGreenGainOne: common.UInt8, // #4805
      WithourResistantBlueGainOne: common.UInt8, // #4817
      FourthDataLen: common.Int32, // #4829
      FourthStartIndex: common.Int32, // #4831
      FourthRegisterAddr: common.Int32, // #4833
      SpecialDataLen: common.Int32, // #4835
      RomoveBadPointsRedGain: common.UInt8, // #4941
      RomoveBadPointsGreenGain: common.UInt8, // #4953
      RomoveBadPointsBlueGain: common.UInt8,
    }),
  ],
  'ChipDP3364SRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3364SRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3364S.decompiled.cs:4635
 */
export const ChipDP3364SRGBVExtendProperty: t.Type<
  ChipDP3364SRGBVExtendProperty,
  ChipDP3364SRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3364SRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3364SRGBVExtendProperty') }),
  ],
  'ChipDP3364SRGBVExtendProperty',
);
export interface ChipDP3364SRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipDP3364SExtendProperty;
  GreenProperty?: ChipDP3364SExtendProperty;
  BlueProperty?: ChipDP3364SExtendProperty;
  VRedProperty?: ChipDP3364SExtendProperty;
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
  RomoveBadPointsRedGain?: number;
  RomoveBadPointsGreenGain?: number;
  RomoveBadPointsBlueGain?: number;
}
export interface ChipDP3364SRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipDP3364SExtendPropertyEncoded;
  GreenProperty?: ChipDP3364SExtendPropertyEncoded;
  BlueProperty?: ChipDP3364SExtendPropertyEncoded;
  VRedProperty?: ChipDP3364SExtendPropertyEncoded;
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
  RomoveBadPointsRedGain?: number;
  RomoveBadPointsGreenGain?: number;
  RomoveBadPointsBlueGain?: number;
}
export interface ChipDP3364SRGBVExtendProperty extends ChipDP3364SRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3364SRGBVExtendProperty';
}
export interface ChipDP3364SRGBVExtendPropertyEncoded extends ChipDP3364SRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3364SRGBVExtendProperty';
}
