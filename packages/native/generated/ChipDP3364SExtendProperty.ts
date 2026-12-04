import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3364SExtendPropertyBase: t.Type<
  ChipDP3364SExtendPropertyBase,
  ChipDP3364SExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #4227
      ChipLibVersion: common.UInt8, // #4231
      EliminateShadowMoment: common.UInt8, // #4233
      EliminateShadowTime: common.UInt8, // #4245
      CouplingOptimizationCoefficient: t.string, // #4257
      GammaSmooth: common.UInt8, // #4270
      GammaSmoothR: common.UInt8, // #4272
      GammaSmoothG: common.UInt8, // #4284
      GammaSmoothB: common.UInt8, // #4296
      GammaSmoothLow: common.UInt8, // #4308
      GammaSmoothLowR: common.UInt8, // #4321
      GammaSmoothLowG: common.UInt8, // #4333
      GammaSmoothLowB: common.UInt8, // #4345
      CurrentGain: common.UInt16, // #4357
      CurrentGainNo: common.UInt16, // #4369
      CouplingOptimizationOne: common.UInt8, // #4381
      CouplingOptimizationOneEnable: common.Bool, // #4393
      CouplingOptimizationLevelEn: common.Bool, // #4405
      CouplingOptimizationEnhance: common.Bool, // #4417
      CouplingOptimizationTwoEnable: common.Bool, // #4429
      CouplingOptimizationTwo: common.UInt8, // #4441
      EliminateShadowLevelEnable: common.Bool, // #4453
      CouplingOptimizationEnable: common.Bool, // #4465
      OpenFaster: common.UInt8, // #4477
      LowGrayPittingOptimization: common.UInt8, // #4490
      LowGrayDisplayEffectEnhance: common.Bool, // #4502
      LowGray: common.UInt8, // #4514
      ConstantCurrentOutputInflectPointLevel: common.UInt8, // #4526
      EliminateShadowLevel: common.UInt8, // #4538
      RemoveBadPoints: common.Bool, // #4550
      CouplingOptimizationLevel: common.UInt8, // #4562
      GammaTwoEnable: common.Bool, // #4574
      CurrentGainTwo: common.UInt8,
    }),
  ],
  'ChipDP3364SExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3364SExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3364S.decompiled.cs:4222
 */
export const ChipDP3364SExtendProperty: t.Type<
  ChipDP3364SExtendProperty,
  ChipDP3364SExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3364SExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3364SExtendProperty') }),
  ],
  'ChipDP3364SExtendProperty',
);
export interface ChipDP3364SExtendPropertyBase extends ChipBaseExtendPropey {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RegValue: number[];
  EliminateShadowMoment?: number;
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
  OpenFaster?: number;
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
export interface ChipDP3364SExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RegValue: number[];
  EliminateShadowMoment?: number;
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
  OpenFaster?: number;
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
export interface ChipDP3364SExtendProperty extends ChipDP3364SExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3364SExtendProperty';
}
export interface ChipDP3364SExtendPropertyEncoded extends ChipDP3364SExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3364SExtendProperty';
}
