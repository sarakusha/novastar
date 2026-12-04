import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipDP3369SExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #4246
      ChipLibVersion: common.UInt8, // #4250
      EliminateShadowMoment: common.UInt8, // #4252
      OpenAdd: common.Bool, // #4264
      OpenFaster: common.UInt8, // #4276
      EliminateShadowTime: common.UInt8, // #4289
      CouplingOptimizationCoefficient: t.string, // #4301
      GammaSmooth: common.UInt8, // #4314
      GammaSmoothR: common.UInt8, // #4316
      GammaSmoothG: common.UInt8, // #4328
      GammaSmoothB: common.UInt8, // #4340
      GammaSmoothLow: common.UInt8, // #4352
      GammaSmoothLowR: common.UInt8, // #4365
      GammaSmoothLowG: common.UInt8, // #4377
      GammaSmoothLowB: common.UInt8, // #4389
      CurrentGain: common.UInt16, // #4401
      CurrentGainNo: common.UInt16, // #4413
      CouplingOptimizationOne: common.UInt8, // #4425
      CouplingOptimizationOneEnable: common.Bool, // #4437
      CouplingOptimizationLevelEn: common.Bool, // #4449
      CouplingOptimizationEnhance: common.Bool, // #4461
      CouplingOptimizationTwoEnable: common.Bool, // #4473
      CouplingOptimizationTwo: common.UInt8, // #4485
      EliminateShadowLevelEnable: common.Bool, // #4497
      CouplingOptimizationEnable: common.Bool, // #4509
      LowGrayPittingOptimization: common.UInt8, // #4521
      LowGrayDisplayEffectEnhance: common.Bool, // #4533
      LowGray: common.UInt8, // #4545
      ConstantCurrentOutputInflectPointLevel: common.UInt8, // #4557
      EliminateShadowLevel: common.UInt8, // #4569
      RemoveBadPoints: common.Bool, // #4581
      CouplingOptimizationLevel: common.UInt8, // #4593
      GammaTwoEnable: common.Bool, // #4605
      CurrentGainTwo: common.UInt8,
    }),
  ],
  'ChipDP3369SExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3369SExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3369S.decompiled.cs:4239
 */
export const ChipDP3369SExtendProperty = t.intersection(
  [
    ChipDP3369SExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3369SExtendProperty') }),
  ],
  'ChipDP3369SExtendProperty',
);
export interface ChipDP3369SExtendProperty extends t.TypeOf<typeof ChipDP3369SExtendProperty> {}
