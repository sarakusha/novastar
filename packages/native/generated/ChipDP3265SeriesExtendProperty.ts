import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3265SeriesExtendPropertyBase: t.Type<
  ChipDP3265SeriesExtendPropertyBase,
  ChipDP3265SeriesExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #4967
      ChipLibVersion: common.UInt8, // #4969
      EliminateShadowMoment: common.UInt8, // #4971
      EliminateShadowTime: common.UInt8, // #4983
      CouplingOptimizationCoefficient: t.string, // #4995
      GammaSmooth: common.UInt8, // #5008
      CurrentGain: common.UInt16, // #5020
      CouplingOptimizationOne: common.UInt8, // #5032
      CouplingOptimizationEnhance: common.Bool, // #5044
      EliminateShadowLevelEnable: common.Bool, // #5056
      CouplingOptimizationEnable: common.Bool, // #5068
      LowGrayPittingOptimization: common.UInt8, // #5080
      LowGrayDisplayEffectEnhance: common.Bool, // #5092
      ConstantCurrentOutputInflectPointLevel: common.UInt8, // #5104
      EliminateShadowLevel: common.UInt8, // #5116
      HighGrayIndependentRefresh: common.UInt8, // #5128
      RemoveBadPoints: common.Bool, // #5140
      CouplingOptimizationLevel: common.UInt8, // #5152
      CouplingOptimizationTwoEnable: common.Bool, // #5164
      CouplingOptimizationTwo: common.UInt8, // #5176
      CurrentGainTwo: common.UInt8, // #5188
      CentralizeDisplayEnable: common.Bool, // #5200
      CentralizeDisplay: common.UInt8, // #5212
      LowGrayDisplayEffectEnhanceThree: common.UInt8,
    }),
  ],
  'ChipDP3265SeriesExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3265SeriesExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3265Series.decompiled.cs:4960
 */
export const ChipDP3265SeriesExtendProperty: t.Type<
  ChipDP3265SeriesExtendProperty,
  ChipDP3265SeriesExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3265SeriesExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3265SeriesExtendProperty') }),
  ],
  'ChipDP3265SeriesExtendProperty',
);
export interface ChipDP3265SeriesExtendPropertyBase extends ChipBaseExtendPropey {
  RegValue: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  EliminateShadowMoment?: number;
  EliminateShadowTime?: number;
  CouplingOptimizationCoefficient?: string;
  GammaSmooth?: number;
  CurrentGain?: number;
  CouplingOptimizationOne?: number;
  CouplingOptimizationEnhance?: boolean;
  EliminateShadowLevelEnable?: boolean;
  CouplingOptimizationEnable?: boolean;
  LowGrayPittingOptimization?: number;
  LowGrayDisplayEffectEnhance?: boolean;
  ConstantCurrentOutputInflectPointLevel?: number;
  EliminateShadowLevel?: number;
  HighGrayIndependentRefresh?: number;
  RemoveBadPoints?: boolean;
  CouplingOptimizationLevel?: number;
  CouplingOptimizationTwoEnable?: boolean;
  CouplingOptimizationTwo?: number;
  CurrentGainTwo?: number;
  CentralizeDisplayEnable?: boolean;
  CentralizeDisplay?: number;
  LowGrayDisplayEffectEnhanceThree?: number;
}
export interface ChipDP3265SeriesExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegValue: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  EliminateShadowMoment?: number;
  EliminateShadowTime?: number;
  CouplingOptimizationCoefficient?: string;
  GammaSmooth?: number;
  CurrentGain?: number;
  CouplingOptimizationOne?: number;
  CouplingOptimizationEnhance?: boolean;
  EliminateShadowLevelEnable?: boolean;
  CouplingOptimizationEnable?: boolean;
  LowGrayPittingOptimization?: number;
  LowGrayDisplayEffectEnhance?: boolean;
  ConstantCurrentOutputInflectPointLevel?: number;
  EliminateShadowLevel?: number;
  HighGrayIndependentRefresh?: number;
  RemoveBadPoints?: boolean;
  CouplingOptimizationLevel?: number;
  CouplingOptimizationTwoEnable?: boolean;
  CouplingOptimizationTwo?: number;
  CurrentGainTwo?: number;
  CentralizeDisplayEnable?: boolean;
  CentralizeDisplay?: number;
  LowGrayDisplayEffectEnhanceThree?: number;
}
export interface ChipDP3265SeriesExtendProperty extends ChipDP3265SeriesExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3265SeriesExtendProperty';
}
export interface ChipDP3265SeriesExtendPropertyEncoded extends ChipDP3265SeriesExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3265SeriesExtendProperty';
}
