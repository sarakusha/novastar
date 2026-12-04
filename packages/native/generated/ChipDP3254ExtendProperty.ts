import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipDP3254ExtendPropertyBase: t.Type<
  ChipDP3254ExtendPropertyBase,
  ChipDP3254ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #4004
      ChipLibVersion: common.UInt8, // #4006
      EliminateShadowMoment: common.UInt8, // #4008
      EliminateShadowTime: common.UInt8, // #4020
      CouplingOptimizationCoefficient: t.string, // #4032
      GammaSmooth: common.UInt8, // #4045
      CurrentGain: common.UInt16, // #4057
      CurrentGainNo: common.UInt16, // #4069
      CouplingOptimizationOne: common.UInt8, // #4081
      CouplingOptimizationOneEnable: common.Bool, // #4093
      CouplingOptimizationEnhance: common.Bool, // #4105
      EliminateShadowLevelEnable: common.Bool, // #4117
      CouplingOptimizationEnable: common.Bool, // #4129
      LowGrayPittingOptimization: common.UInt8, // #4141
      LowGrayDisplayEffectEnhance: common.Bool, // #4153
      ConstantCurrentOutputInflectPointLevel: common.UInt8, // #4165
      EliminateShadowLevel: common.UInt8, // #4177
      RemoveBadPoints: common.Bool, // #4189
      CouplingOptimizationLevel: common.UInt8, // #4201
      CouplingOptimizationTwoEnable: common.Bool, // #4213
      CouplingOptimizationTwo: common.UInt8, // #4225
      CurrentGainTwo: common.UInt8, // #4237
      LowGrayDisplayEffectEnhanceThree: common.UInt8,
    }),
  ],
  'ChipDP3254ExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3254ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3254.decompiled.cs:3995
 */
export const ChipDP3254ExtendProperty: t.Type<
  ChipDP3254ExtendProperty,
  ChipDP3254ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3254ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3254ExtendProperty') }),
  ],
  'ChipDP3254ExtendProperty',
);
export interface ChipDP3254ExtendPropertyBase extends ChipBaseExtendPropey {
  RegValue: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  EliminateShadowMoment?: number;
  EliminateShadowTime?: number;
  CouplingOptimizationCoefficient?: string;
  GammaSmooth?: number;
  CurrentGain?: number;
  CurrentGainNo?: number;
  CouplingOptimizationOne?: number;
  CouplingOptimizationOneEnable?: boolean;
  CouplingOptimizationEnhance?: boolean;
  EliminateShadowLevelEnable?: boolean;
  CouplingOptimizationEnable?: boolean;
  LowGrayPittingOptimization?: number;
  LowGrayDisplayEffectEnhance?: boolean;
  ConstantCurrentOutputInflectPointLevel?: number;
  EliminateShadowLevel?: number;
  RemoveBadPoints?: boolean;
  CouplingOptimizationLevel?: number;
  CouplingOptimizationTwoEnable?: boolean;
  CouplingOptimizationTwo?: number;
  CurrentGainTwo?: number;
  LowGrayDisplayEffectEnhanceThree?: number;
}
export type ChipDP3254ExtendPropertyBaseEncoded = ChipDP3254ExtendPropertyBase;
export interface ChipDP3254ExtendProperty extends ChipDP3254ExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3254ExtendProperty';
}
export type ChipDP3254ExtendPropertyEncoded = ChipDP3254ExtendProperty;
