import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipDP3364SExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #4196
      ChipLibVersion: common.UInt8, // #4200
      EliminateShadowMoment: common.UInt8, // #4202
      EliminateShadowTime: common.UInt8, // #4214
      CouplingOptimizationCoefficient: t.string, // #4226
      GammaSmooth: common.UInt8, // #4239
      GammaSmoothR: common.UInt8, // #4241
      GammaSmoothG: common.UInt8, // #4253
      GammaSmoothB: common.UInt8, // #4265
      GammaSmoothLow: common.UInt8, // #4277
      GammaSmoothLowR: common.UInt8, // #4290
      GammaSmoothLowG: common.UInt8, // #4302
      GammaSmoothLowB: common.UInt8, // #4314
      CurrentGain: common.UInt16, // #4326
      CurrentGainNo: common.UInt16, // #4338
      CouplingOptimizationOne: common.UInt8, // #4350
      CouplingOptimizationOneEnable: common.Bool, // #4362
      CouplingOptimizationLevelEn: common.Bool, // #4374
      CouplingOptimizationEnhance: common.Bool, // #4386
      CouplingOptimizationTwoEnable: common.Bool, // #4398
      CouplingOptimizationTwo: common.UInt8, // #4410
      EliminateShadowLevelEnable: common.Bool, // #4422
      CouplingOptimizationEnable: common.Bool, // #4434
      OpenFaster: common.UInt8, // #4446
      LowGrayPittingOptimization: common.UInt8, // #4459
      LowGrayDisplayEffectEnhance: common.Bool, // #4471
      LowGray: common.UInt8, // #4483
      ConstantCurrentOutputInflectPointLevel: common.UInt8, // #4495
      EliminateShadowLevel: common.UInt8, // #4507
      RemoveBadPoints: common.Bool, // #4519
      CouplingOptimizationLevel: common.UInt8, // #4531
      GammaTwoEnable: common.Bool, // #4543
      CurrentGainTwo: common.UInt8,
    }),
  ],
  'ChipDP3364SExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3364SExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3364S.decompiled.cs:4189
 */
export const ChipDP3364SExtendProperty = t.intersection(
  [
    ChipDP3364SExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3364SExtendProperty') }),
  ],
  'ChipDP3364SExtendProperty',
);
export interface ChipDP3364SExtendProperty extends t.TypeOf<typeof ChipDP3364SExtendProperty> {}
