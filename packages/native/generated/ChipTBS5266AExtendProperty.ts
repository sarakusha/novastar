import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipTBS5266AExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENTH: common.Int32_47, // #3584
      REMOVEBADPOINTSREGLENGTH: common.Int32_6, // #3590
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #3592
      RemoveBadPointsRegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3588
      ChipLibVersion: common.UInt8, // #3594
      ShadowEliminationElectric: common.UInt8, // #3596
      BlankTime: common.UInt8, // #3608
      OcclusionOptimizationOne: common.UInt8, // #3620
      OcclusionOptimizationTwo: common.Bool, // #3632
      LowGrayCompsentionOne: common.UInt8, // #3644
      LowGrayCompsentionTwo: common.UInt8, // #3656
      LowAshColorCastCompensation3: common.UInt8, // #3668
      LowgrayBrightCompensationTime: common.UInt8, // #3680
      LowGrayBrightComps1: common.UInt8, // #3692
      CouplingOptimization1: common.UInt8, // #3705
      EnableCouplingToAdjust2: common.UInt8, // #3717
      EnableCouplingToAdjust3: common.UInt8, // #3729
      KneeVoltage: common.UInt8, // #3741
      CouplingOptimizationEnModel: common.UInt8, // #3753
      GradualTransitionOptimization2: common.UInt8, // #3765
      GradualTransitionOptimization3: common.UInt8, // #3778
      OpenDetectionVoltage: common.UInt8, // #3790
      ShortDetectionVoltage: common.UInt8, // #3802
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipTBS5266AExtendPropertyBase',
);
/**
 * Codec for {@link ChipTBS5266AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTBS5266A.decompiled.cs:3581
 */
export const ChipTBS5266AExtendProperty = t.intersection(
  [
    ChipTBS5266AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTBS5266AExtendProperty') }),
  ],
  'ChipTBS5266AExtendProperty',
);
export interface ChipTBS5266AExtendProperty extends t.TypeOf<typeof ChipTBS5266AExtendProperty> {}
