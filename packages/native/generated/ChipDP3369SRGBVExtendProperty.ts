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
      AsynchronousRefresh: common.Int32_64, // #4713
      AsynchronousMaxRefresh: common.Int32_128, // #4790
      GammaStepSize: common.UInt8_1, // #4802
      GammaMaxRatio: common.Numeric_1,
    }),
    t.partial({
      RedProperty: ChipDP3369SExtendProperty, // #4662
      GreenProperty: ChipDP3369SExtendProperty, // #4664
      BlueProperty: ChipDP3369SExtendProperty, // #4666
      VRedProperty: ChipDP3369SExtendProperty, // #4668
      SpecialRegisterAddr: common.UInt32, // #4670
      IsUseNewModule: common.Bool, // #4672
      ChipLibVersion: common.UInt8, // #4674
      ScanType: common.UInt8, // #4676
      DisplayRefreshRate: common.UInt16, // #4688
      RefunmperEn: common.UInt16, // #4715
      LineGraydepth: common.UInt16, // #4717
      GclkFrequencyCoefficient: common.UInt8, // #4729
      HighGrayIndependentRefresh: common.UInt8, // #4742
      BlackScreenDynamicConserveEnergy: common.UInt8, // #4754
      IsExternalResistor: common.UInt8, // #4766
      RemoveBadPoints: common.Bool, // #4778
      IsGammaDllMode: common.Bool, // #4804
      IsAdvancedMode: common.Bool, // #4806
      IsOpenNoRes: common.Bool, // #4818
      WithourResistantRedGainOne: common.UInt8, // #4830
      WithourResistantGreenGainOne: common.UInt8, // #4842
      WithourResistantBlueGainOne: common.UInt8, // #4854
      FourthDataLen: common.Int32, // #4866
      FourthStartIndex: common.Int32, // #4868
      FourthRegisterAddr: common.Int32, // #4870
      SpecialDataLen: common.Int32, // #4872
      RomoveBadPointsRedGain: common.UInt8, // #4978
      RomoveBadPointsGreenGain: common.UInt8, // #4990
      RomoveBadPointsBlueGain: common.UInt8,
    }),
  ],
  'ChipDP3369SRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3369SRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3369S.decompiled.cs:4659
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
