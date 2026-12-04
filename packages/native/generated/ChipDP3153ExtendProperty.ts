import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3153ExtendPropertyBase: t.Type<
  ChipDP3153ExtendPropertyBase,
  ChipDP3153ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3431
      ChipLibVersion: common.UInt8, // #3433
      EliminateShadowMoment: common.UInt8, // #3435
      EliminateShadowTime: common.UInt8, // #3447
      CouplingOptimizationCoefficient: t.string, // #3459
      GammaSmooth: common.UInt8, // #3472
      CurrentGain: common.UInt16, // #3484
      ExternalResistanceOrCurrent: common.UInt8, // #3496
      ExternalResistanceRCurrent: common.UInt16, // #3508
      ExternalResistanceGCurrent: common.UInt16, // #3520
      ExternalResistanceBCurrent: common.UInt16, // #3532
      CouplingOptimizationOne: common.UInt8, // #3544
      CouplingOptimizationOneEnable: common.Bool, // #3556
      CouplingOptimizationEnhance: common.Bool, // #3568
      EliminateShadowLevelEnable: common.Bool, // #3580
      CouplingOptimizationEnable: common.Bool, // #3592
      LowGrayPittingOptimization: common.UInt8, // #3604
      LowGrayDisplayEffectEnhance: common.Bool, // #3616
      ConstantCurrentOutputInflectPointLevel: common.UInt8, // #3628
      EliminateShadowLevel: common.UInt8, // #3640
      RemoveBadPoints: common.Bool, // #3652
      CouplingOptimizationLevel: common.UInt8, // #3664
      CouplingOptimizationTwoEnable: common.Bool, // #3676
      CouplingOptimizationTwo: common.UInt8, // #3688
      CurrentGainTwo: common.UInt8, // #3700
      LowGrayDisplayEffectEnhanceThree: common.UInt8,
    }),
  ],
  'ChipDP3153ExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3153ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3153.decompiled.cs:3424
 */
export const ChipDP3153ExtendProperty: t.Type<
  ChipDP3153ExtendProperty,
  ChipDP3153ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3153ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3153ExtendProperty') }),
  ],
  'ChipDP3153ExtendProperty',
);
export interface ChipDP3153ExtendPropertyBase extends ChipBaseExtendPropey {
  RegValue: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  EliminateShadowMoment?: number;
  EliminateShadowTime?: number;
  CouplingOptimizationCoefficient?: string;
  GammaSmooth?: number;
  CurrentGain?: number;
  ExternalResistanceOrCurrent?: number;
  ExternalResistanceRCurrent?: number;
  ExternalResistanceGCurrent?: number;
  ExternalResistanceBCurrent?: number;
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
export interface ChipDP3153ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegValue: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  EliminateShadowMoment?: number;
  EliminateShadowTime?: number;
  CouplingOptimizationCoefficient?: string;
  GammaSmooth?: number;
  CurrentGain?: number;
  ExternalResistanceOrCurrent?: number;
  ExternalResistanceRCurrent?: number;
  ExternalResistanceGCurrent?: number;
  ExternalResistanceBCurrent?: number;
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
export interface ChipDP3153ExtendProperty extends ChipDP3153ExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3153ExtendProperty';
}
export interface ChipDP3153ExtendPropertyEncoded extends ChipDP3153ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3153ExtendProperty';
}
