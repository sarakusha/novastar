import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipDP3153ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3407
      ChipLibVersion: common.UInt8, // #3409
      EliminateShadowMoment: common.UInt8, // #3411
      EliminateShadowTime: common.UInt8, // #3423
      CouplingOptimizationCoefficient: t.string, // #3435
      GammaSmooth: common.UInt8, // #3448
      CurrentGain: common.UInt16, // #3460
      ExternalResistanceOrCurrent: common.UInt8, // #3472
      ExternalResistanceRCurrent: common.UInt16, // #3484
      ExternalResistanceGCurrent: common.UInt16, // #3496
      ExternalResistanceBCurrent: common.UInt16, // #3508
      CouplingOptimizationOne: common.UInt8, // #3520
      CouplingOptimizationOneEnable: common.Bool, // #3532
      CouplingOptimizationEnhance: common.Bool, // #3544
      EliminateShadowLevelEnable: common.Bool, // #3556
      CouplingOptimizationEnable: common.Bool, // #3568
      LowGrayPittingOptimization: common.UInt8, // #3580
      LowGrayDisplayEffectEnhance: common.Bool, // #3592
      ConstantCurrentOutputInflectPointLevel: common.UInt8, // #3604
      EliminateShadowLevel: common.UInt8, // #3616
      RemoveBadPoints: common.Bool, // #3628
      CouplingOptimizationLevel: common.UInt8, // #3640
      CouplingOptimizationTwoEnable: common.Bool, // #3652
      CouplingOptimizationTwo: common.UInt8, // #3664
      CurrentGainTwo: common.UInt8, // #3676
      LowGrayDisplayEffectEnhanceThree: common.UInt8,
    }),
  ],
  'ChipDP3153ExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3153ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3153.decompiled.cs:3398
 */
export const ChipDP3153ExtendProperty = t.intersection(
  [
    ChipDP3153ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3153ExtendProperty') }),
  ],
  'ChipDP3153ExtendProperty',
);
export interface ChipDP3153ExtendProperty extends t.TypeOf<typeof ChipDP3153ExtendProperty> {}
