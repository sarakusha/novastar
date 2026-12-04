import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3365SExtendPropertyBase: t.Type<
  ChipDP3365SExtendPropertyBase,
  ChipDP3365SExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #4695
      ChipLibVersion: common.UInt8, // #4697
      EliminateShadowMoment: common.UInt8, // #4699
      OpenAdd: common.Bool, // #4712
      OpenFaster: common.UInt8, // #4724
      EliminateShadowTime: common.UInt8, // #4737
      CouplingOptimizationCoefficient: t.string, // #4750
      GammaSmoothR: common.UInt8, // #4763
      GammaSmoothG: common.UInt8, // #4775
      GammaSmoothB: common.UInt8, // #4787
      GammaSmooth: common.UInt8, // #4799
      GammaSmoothLow: common.UInt8, // #4801
      GammaSmoothLowR: common.UInt8, // #4824
      GammaSmoothLowG: common.UInt8, // #4836
      GammaSmoothLowB: common.UInt8, // #4848
      CurrentGain: common.UInt16, // #4860
      CurrentGainNo: common.UInt16, // #4872
      CouplingOptimizationOne: common.UInt8, // #4884
      CouplingOptimizationOneEnable: common.Bool, // #4896
      CouplingOptimizationLevelEn: common.Bool, // #4908
      CouplingOptimizationEnhance: common.Bool, // #4920
      CouplingOptimizationTwoEnable: common.Bool, // #4932
      CouplingOptimizationTwo: common.UInt8, // #4944
      EliminateShadowLevelEnable: common.Bool, // #4956
      CouplingOptimizationEnable: common.Bool, // #4968
      DoublePin: common.Bool, // #4980
      Beip: common.Bool, // #4992
      LowGrayPittingOptimization: common.UInt8, // #5004
      LowGrayDisplayEffectEnhance: common.Bool, // #5016
      LowGray: common.UInt8, // #5028
      ConstantCurrentOutputInflectPointLevel: common.UInt8, // #5042
      EliminateShadowLevel: common.UInt8, // #5054
      RemoveBadPoints: common.Bool, // #5066
      CouplingOptimizationLevel: common.UInt8, // #5078
      GammaTwoEnable: common.Bool, // #5090
      CurrentGainTwo: common.UInt8,
    }),
  ],
  'ChipDP3365SExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3365SExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3365S.decompiled.cs:4688
 */
export const ChipDP3365SExtendProperty: t.Type<
  ChipDP3365SExtendProperty,
  ChipDP3365SExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3365SExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3365SExtendProperty') }),
  ],
  'ChipDP3365SExtendProperty',
);
export interface ChipDP3365SExtendPropertyBase extends ChipBaseExtendPropey {
  RegValue: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  EliminateShadowMoment?: number;
  OpenAdd?: boolean;
  OpenFaster?: number;
  EliminateShadowTime?: number;
  CouplingOptimizationCoefficient?: string;
  GammaSmoothR?: number;
  GammaSmoothG?: number;
  GammaSmoothB?: number;
  GammaSmooth?: number;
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
  DoublePin?: boolean;
  Beip?: boolean;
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
export interface ChipDP3365SExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegValue: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  EliminateShadowMoment?: number;
  OpenAdd?: boolean;
  OpenFaster?: number;
  EliminateShadowTime?: number;
  CouplingOptimizationCoefficient?: string;
  GammaSmoothR?: number;
  GammaSmoothG?: number;
  GammaSmoothB?: number;
  GammaSmooth?: number;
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
  DoublePin?: boolean;
  Beip?: boolean;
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
export interface ChipDP3365SExtendProperty extends ChipDP3365SExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3365SExtendProperty';
}
export interface ChipDP3365SExtendPropertyEncoded extends ChipDP3365SExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3365SExtendProperty';
}
