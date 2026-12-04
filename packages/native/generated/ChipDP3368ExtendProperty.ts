import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3368ExtendPropertyBase: t.Type<
  ChipDP3368ExtendPropertyBase,
  ChipDP3368ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #4128
      ChipLibVersion: common.UInt8, // #4130
      EliminateShadowMoment: common.UInt8, // #4132
      EliminateShadowTime: common.UInt8, // #4144
      CouplingOptimizationCoefficient: t.string, // #4156
      GammaSmooth: common.UInt8, // #4169
      CurrentGain: common.UInt16, // #4181
      CouplingOptimizationOne: common.UInt8, // #4193
      CouplingOptimizationEnhance: common.Bool, // #4205
      EliminateShadowLevelEnable: common.Bool, // #4217
      CouplingOptimizationEnable: common.Bool, // #4229
      LowGrayPittingOptimization: common.UInt8, // #4241
      LowGrayDisplayEffectEnhance: common.Bool, // #4253
      ConstantCurrentOutputInflectPointLevel: common.UInt8, // #4265
      EliminateShadowLevel: common.UInt8, // #4277
      EliminateShadowLevelEn: common.Bool, // #4289
      CouplingOptimizationLevel: common.UInt8,
    }),
  ],
  'ChipDP3368ExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3368ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3368.decompiled.cs:4121
 */
export const ChipDP3368ExtendProperty: t.Type<
  ChipDP3368ExtendProperty,
  ChipDP3368ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3368ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3368ExtendProperty') }),
  ],
  'ChipDP3368ExtendProperty',
);
export interface ChipDP3368ExtendPropertyBase extends ChipBaseExtendPropey {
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
  EliminateShadowLevelEn?: boolean;
  CouplingOptimizationLevel?: number;
}
export interface ChipDP3368ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
  EliminateShadowLevelEn?: boolean;
  CouplingOptimizationLevel?: number;
}
export interface ChipDP3368ExtendProperty extends ChipDP3368ExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3368ExtendProperty';
}
export interface ChipDP3368ExtendPropertyEncoded extends ChipDP3368ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3368ExtendProperty';
}
