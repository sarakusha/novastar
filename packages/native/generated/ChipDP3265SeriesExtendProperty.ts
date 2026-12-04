import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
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
      IsUseNewModule: common.Bool, // #4964
      ChipLibVersion: common.UInt8, // #4966
      EliminateShadowMoment: common.UInt8, // #4968
      EliminateShadowTime: common.UInt8, // #4980
      CouplingOptimizationCoefficient: t.string, // #4992
      GammaSmooth: common.UInt8, // #5005
      CurrentGain: common.UInt16, // #5017
      CouplingOptimizationOne: common.UInt8, // #5029
      CouplingOptimizationEnhance: common.Bool, // #5041
      EliminateShadowLevelEnable: common.Bool, // #5053
      CouplingOptimizationEnable: common.Bool, // #5065
      LowGrayPittingOptimization: common.UInt8, // #5077
      LowGrayDisplayEffectEnhance: common.Bool, // #5089
      ConstantCurrentOutputInflectPointLevel: common.UInt8, // #5101
      EliminateShadowLevel: common.UInt8, // #5113
      HighGrayIndependentRefresh: common.UInt8, // #5125
      RemoveBadPoints: common.Bool, // #5137
      CouplingOptimizationLevel: common.UInt8, // #5149
      CouplingOptimizationTwoEnable: common.Bool, // #5161
      CouplingOptimizationTwo: common.UInt8, // #5173
      CurrentGainTwo: common.UInt8, // #5185
      CentralizeDisplayEnable: common.Bool, // #5197
      CentralizeDisplay: common.UInt8, // #5209
      LowGrayDisplayEffectEnhanceThree: common.UInt8,
    }),
  ],
  'ChipDP3265SeriesExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3265SeriesExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3265Series.decompiled.cs:4957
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
export type ChipDP3265SeriesExtendPropertyBaseEncoded = ChipDP3265SeriesExtendPropertyBase;
export interface ChipDP3265SeriesExtendProperty extends ChipDP3265SeriesExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3265SeriesExtendProperty';
}
export type ChipDP3265SeriesExtendPropertyEncoded = ChipDP3265SeriesExtendProperty;
