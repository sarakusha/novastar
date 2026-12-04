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
      AsynchronousRefresh: common.Int32_64, // #4646
      AsynchronousMaxRefresh: common.Int32_128, // #4722
      GammaStepSize: common.UInt8_1, // #4734
      GammaMaxRatio: common.Numeric_1,
    }),
    t.partial({
      RedProperty: ChipDP3364SExtendProperty, // #4607
      GreenProperty: ChipDP3364SExtendProperty, // #4609
      BlueProperty: ChipDP3364SExtendProperty, // #4611
      VRedProperty: ChipDP3364SExtendProperty, // #4613
      SpecialRegisterAddr: common.UInt32, // #4615
      IsUseNewModule: common.Bool, // #4617
      ChipLibVersion: common.UInt8, // #4619
      ScanType: common.UInt8, // #4621
      DisplayRefreshRate: common.UInt16, // #4648
      LineGraydepth: common.UInt16, // #4650
      GclkFrequencyCoefficient: common.UInt8, // #4662
      HighGrayIndependentRefresh: common.UInt8, // #4674
      BlackScreenDynamicConserveEnergy: common.UInt8, // #4686
      IsExternalResistor: common.UInt8, // #4698
      RemoveBadPoints: common.Bool, // #4710
      IsGammaDllMode: common.Bool, // #4736
      IsAdvancedMode: common.Bool, // #4738
      IsOpenNoRes: common.Bool, // #4750
      WithourResistantRedGainOne: common.UInt8, // #4762
      WithourResistantGreenGainOne: common.UInt8, // #4774
      WithourResistantBlueGainOne: common.UInt8, // #4786
      FourthDataLen: common.Int32, // #4798
      FourthStartIndex: common.Int32, // #4800
      FourthRegisterAddr: common.Int32, // #4802
      SpecialDataLen: common.Int32, // #4804
      RomoveBadPointsRedGain: common.UInt8, // #4910
      RomoveBadPointsGreenGain: common.UInt8, // #4922
      RomoveBadPointsBlueGain: common.UInt8,
    }),
  ],
  'ChipDP3364SRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3364SRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3364S.decompiled.cs:4604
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
