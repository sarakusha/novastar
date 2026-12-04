import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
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
      IsUseNewModule: common.Bool, // #4063
      ChipLibVersion: common.UInt8, // #4065
      EliminateShadowMoment: common.UInt8, // #4067
      EliminateShadowTime: common.UInt8, // #4079
      CouplingOptimizationCoefficient: t.string, // #4091
      GammaSmooth: common.UInt8, // #4104
      CurrentGain: common.UInt16, // #4116
      CouplingOptimizationOne: common.UInt8, // #4128
      CouplingOptimizationEnhance: common.Bool, // #4140
      EliminateShadowLevelEnable: common.Bool, // #4152
      CouplingOptimizationEnable: common.Bool, // #4164
      LowGrayPittingOptimization: common.UInt8, // #4176
      LowGrayDisplayEffectEnhance: common.Bool, // #4188
      ConstantCurrentOutputInflectPointLevel: common.UInt8, // #4200
      EliminateShadowLevel: common.UInt8, // #4212
      EliminateShadowLevelEn: common.Bool, // #4224
      CouplingOptimizationLevel: common.UInt8,
    }),
  ],
  'ChipDP3368ExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3368ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3368.decompiled.cs:4054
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
export type ChipDP3368ExtendPropertyBaseEncoded = ChipDP3368ExtendPropertyBase;
export interface ChipDP3368ExtendProperty extends ChipDP3368ExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3368ExtendProperty';
}
export type ChipDP3368ExtendPropertyEncoded = ChipDP3368ExtendProperty;
