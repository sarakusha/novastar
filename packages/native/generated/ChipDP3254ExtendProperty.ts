import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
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
      IsUseNewModule: common.Bool, // #4034
      ChipLibVersion: common.UInt8, // #4036
      EliminateShadowMoment: common.UInt8, // #4038
      EliminateShadowTime: common.UInt8, // #4050
      CouplingOptimizationCoefficient: t.string, // #4062
      GammaSmooth: common.UInt8, // #4075
      CurrentGain: common.UInt16, // #4087
      CurrentGainNo: common.UInt16, // #4099
      CouplingOptimizationOne: common.UInt8, // #4111
      CouplingOptimizationOneEnable: common.Bool, // #4123
      CouplingOptimizationEnhance: common.Bool, // #4135
      EliminateShadowLevelEnable: common.Bool, // #4147
      CouplingOptimizationEnable: common.Bool, // #4159
      LowGrayPittingOptimization: common.UInt8, // #4171
      LowGrayDisplayEffectEnhance: common.Bool, // #4183
      ConstantCurrentOutputInflectPointLevel: common.UInt8, // #4195
      EliminateShadowLevel: common.UInt8, // #4207
      RemoveBadPoints: common.Bool, // #4219
      CouplingOptimizationLevel: common.UInt8, // #4231
      CouplingOptimizationTwoEnable: common.Bool, // #4243
      CouplingOptimizationTwo: common.UInt8, // #4255
      CurrentGainTwo: common.UInt8, // #4267
      LowGrayDisplayEffectEnhanceThree: common.UInt8,
    }),
  ],
  'ChipDP3254ExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3254ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3254.decompiled.cs:4027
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
export interface ChipDP3254ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipDP3254ExtendProperty extends ChipDP3254ExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3254ExtendProperty';
}
export interface ChipDP3254ExtendPropertyEncoded extends ChipDP3254ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3254ExtendProperty';
}
