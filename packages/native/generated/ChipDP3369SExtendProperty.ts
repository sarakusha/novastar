import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3369SExtendPropertyBase: t.Type<
  ChipDP3369SExtendPropertyBase,
  ChipDP3369SExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #4242
      ChipLibVersion: common.UInt8, // #4246
      EliminateShadowMoment: common.UInt8, // #4248
      OpenAdd: common.Bool, // #4260
      OpenFaster: common.UInt8, // #4272
      EliminateShadowTime: common.UInt8, // #4285
      CouplingOptimizationCoefficient: t.string, // #4297
      GammaSmooth: common.UInt8, // #4310
      GammaSmoothR: common.UInt8, // #4312
      GammaSmoothG: common.UInt8, // #4324
      GammaSmoothB: common.UInt8, // #4336
      GammaSmoothLow: common.UInt8, // #4348
      GammaSmoothLowR: common.UInt8, // #4361
      GammaSmoothLowG: common.UInt8, // #4373
      GammaSmoothLowB: common.UInt8, // #4385
      CurrentGain: common.UInt16, // #4397
      CurrentGainNo: common.UInt16, // #4409
      CouplingOptimizationOne: common.UInt8, // #4421
      CouplingOptimizationOneEnable: common.Bool, // #4433
      CouplingOptimizationLevelEn: common.Bool, // #4445
      CouplingOptimizationEnhance: common.Bool, // #4457
      CouplingOptimizationTwoEnable: common.Bool, // #4469
      CouplingOptimizationTwo: common.UInt8, // #4481
      EliminateShadowLevelEnable: common.Bool, // #4493
      CouplingOptimizationEnable: common.Bool, // #4505
      LowGrayPittingOptimization: common.UInt8, // #4517
      LowGrayDisplayEffectEnhance: common.Bool, // #4529
      LowGray: common.UInt8, // #4541
      ConstantCurrentOutputInflectPointLevel: common.UInt8, // #4553
      EliminateShadowLevel: common.UInt8, // #4565
      RemoveBadPoints: common.Bool, // #4577
      CouplingOptimizationLevel: common.UInt8, // #4589
      GammaTwoEnable: common.Bool, // #4601
      CurrentGainTwo: common.UInt8,
    }),
  ],
  'ChipDP3369SExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3369SExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3369S.decompiled.cs:4237
 */
export const ChipDP3369SExtendProperty: t.Type<
  ChipDP3369SExtendProperty,
  ChipDP3369SExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3369SExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3369SExtendProperty') }),
  ],
  'ChipDP3369SExtendProperty',
);
export interface ChipDP3369SExtendPropertyBase extends ChipBaseExtendPropey {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RegValue: number[];
  EliminateShadowMoment?: number;
  OpenAdd?: boolean;
  OpenFaster?: number;
  EliminateShadowTime?: number;
  CouplingOptimizationCoefficient?: string;
  GammaSmooth?: number;
  GammaSmoothR?: number;
  GammaSmoothG?: number;
  GammaSmoothB?: number;
  GammaSmoothLow?: number;
  GammaSmoothLowR?: number;
  GammaSmoothLowG?: number;
  GammaSmoothLowB?: number;
  CurrentGain?: number;
  CurrentGainNo?: number;
  CouplingOptimizationOne?: number;
  CouplingOptimizationOneEnable?: boolean;
  CouplingOptimizationLevelEn?: boolean;
  CouplingOptimizationEnhance?: boolean;
  CouplingOptimizationTwoEnable?: boolean;
  CouplingOptimizationTwo?: number;
  EliminateShadowLevelEnable?: boolean;
  CouplingOptimizationEnable?: boolean;
  LowGrayPittingOptimization?: number;
  LowGrayDisplayEffectEnhance?: boolean;
  LowGray?: number;
  ConstantCurrentOutputInflectPointLevel?: number;
  EliminateShadowLevel?: number;
  RemoveBadPoints?: boolean;
  CouplingOptimizationLevel?: number;
  GammaTwoEnable?: boolean;
  CurrentGainTwo?: number;
}
export interface ChipDP3369SExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RegValue: number[];
  EliminateShadowMoment?: number;
  OpenAdd?: boolean;
  OpenFaster?: number;
  EliminateShadowTime?: number;
  CouplingOptimizationCoefficient?: string;
  GammaSmooth?: number;
  GammaSmoothR?: number;
  GammaSmoothG?: number;
  GammaSmoothB?: number;
  GammaSmoothLow?: number;
  GammaSmoothLowR?: number;
  GammaSmoothLowG?: number;
  GammaSmoothLowB?: number;
  CurrentGain?: number;
  CurrentGainNo?: number;
  CouplingOptimizationOne?: number;
  CouplingOptimizationOneEnable?: boolean;
  CouplingOptimizationLevelEn?: boolean;
  CouplingOptimizationEnhance?: boolean;
  CouplingOptimizationTwoEnable?: boolean;
  CouplingOptimizationTwo?: number;
  EliminateShadowLevelEnable?: boolean;
  CouplingOptimizationEnable?: boolean;
  LowGrayPittingOptimization?: number;
  LowGrayDisplayEffectEnhance?: boolean;
  LowGray?: number;
  ConstantCurrentOutputInflectPointLevel?: number;
  EliminateShadowLevel?: number;
  RemoveBadPoints?: boolean;
  CouplingOptimizationLevel?: number;
  GammaTwoEnable?: boolean;
  CurrentGainTwo?: number;
}
export interface ChipDP3369SExtendProperty extends ChipDP3369SExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3369SExtendProperty';
}
export interface ChipDP3369SExtendPropertyEncoded extends ChipDP3369SExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3369SExtendProperty';
}
