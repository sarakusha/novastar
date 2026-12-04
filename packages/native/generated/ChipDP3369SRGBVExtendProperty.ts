import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipDP3369SExtendProperty,
  ChipDP3369SExtendPropertyEncoded,
} from './ChipDP3369SExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3369SRGBVExtendPropertyBase: t.Type<
  ChipDP3369SRGBVExtendPropertyBase,
  ChipDP3369SRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      AsynchronousRefresh: common.Int32_64, // #4717
      AsynchronousMaxRefresh: common.Int32_128, // #4794
      GammaStepSize: common.UInt8_1, // #4806
      GammaMaxRatio: common.Numeric_1,
    }),
    t.partial({
      RedProperty: ChipDP3369SExtendProperty, // #4666
      GreenProperty: ChipDP3369SExtendProperty, // #4668
      BlueProperty: ChipDP3369SExtendProperty, // #4670
      VRedProperty: ChipDP3369SExtendProperty, // #4672
      SpecialRegisterAddr: common.UInt32, // #4674
      IsUseNewModule: common.Bool, // #4676
      ChipLibVersion: common.UInt8, // #4678
      ScanType: common.UInt8, // #4680
      DisplayRefreshRate: common.UInt16, // #4692
      RefunmperEn: common.UInt16, // #4719
      LineGraydepth: common.UInt16, // #4721
      GclkFrequencyCoefficient: common.UInt8, // #4733
      HighGrayIndependentRefresh: common.UInt8, // #4746
      BlackScreenDynamicConserveEnergy: common.UInt8, // #4758
      IsExternalResistor: common.UInt8, // #4770
      RemoveBadPoints: common.Bool, // #4782
      IsGammaDllMode: common.Bool, // #4808
      IsAdvancedMode: common.Bool, // #4810
      IsOpenNoRes: common.Bool, // #4822
      WithourResistantRedGainOne: common.UInt8, // #4834
      WithourResistantGreenGainOne: common.UInt8, // #4846
      WithourResistantBlueGainOne: common.UInt8, // #4858
      FourthDataLen: common.Int32, // #4870
      FourthStartIndex: common.Int32, // #4872
      FourthRegisterAddr: common.Int32, // #4874
      SpecialDataLen: common.Int32, // #4876
      RomoveBadPointsRedGain: common.UInt8, // #4982
      RomoveBadPointsGreenGain: common.UInt8, // #4994
      RomoveBadPointsBlueGain: common.UInt8,
    }),
  ],
  'ChipDP3369SRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3369SRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3369S.decompiled.cs:4663
 */
export const ChipDP3369SRGBVExtendProperty: t.Type<
  ChipDP3369SRGBVExtendProperty,
  ChipDP3369SRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3369SRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3369SRGBVExtendProperty') }),
  ],
  'ChipDP3369SRGBVExtendProperty',
);
export interface ChipDP3369SRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipDP3369SExtendProperty;
  GreenProperty?: ChipDP3369SExtendProperty;
  BlueProperty?: ChipDP3369SExtendProperty;
  VRedProperty?: ChipDP3369SExtendProperty;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  DisplayRefreshRate?: number;
  RefunmperEn?: number;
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
export interface ChipDP3369SRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipDP3369SExtendPropertyEncoded;
  GreenProperty?: ChipDP3369SExtendPropertyEncoded;
  BlueProperty?: ChipDP3369SExtendPropertyEncoded;
  VRedProperty?: ChipDP3369SExtendPropertyEncoded;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  DisplayRefreshRate?: number;
  RefunmperEn?: number;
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
export interface ChipDP3369SRGBVExtendProperty extends ChipDP3369SRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3369SRGBVExtendProperty';
}
export interface ChipDP3369SRGBVExtendPropertyEncoded extends ChipDP3369SRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3369SRGBVExtendProperty';
}
