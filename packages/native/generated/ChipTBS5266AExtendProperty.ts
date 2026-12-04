import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipTBS5266AExtendPropertyBase: t.Type<
  ChipTBS5266AExtendPropertyBase,
  ChipTBS5266AExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTBS5266A.decompiled.cs:3583
 */
export const ChipTBS5266AExtendProperty: t.Type<
  ChipTBS5266AExtendProperty,
  ChipTBS5266AExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTBS5266AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTBS5266AExtendProperty') }),
  ],
  'ChipTBS5266AExtendProperty',
);
export interface ChipTBS5266AExtendPropertyBase extends ChipBaseExtendPropey {
  REGLENTH: number;
  REMOVEBADPOINTSREGLENGTH: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RegValue: number[];
  RemoveBadPointsRegValue: number[];
  ShadowEliminationElectric?: number;
  BlankTime?: number;
  OcclusionOptimizationOne?: number;
  OcclusionOptimizationTwo?: boolean;
  LowGrayCompsentionOne?: number;
  LowGrayCompsentionTwo?: number;
  LowAshColorCastCompensation3?: number;
  LowgrayBrightCompensationTime?: number;
  LowGrayBrightComps1?: number;
  CouplingOptimization1?: number;
  EnableCouplingToAdjust2?: number;
  EnableCouplingToAdjust3?: number;
  KneeVoltage?: number;
  CouplingOptimizationEnModel?: number;
  GradualTransitionOptimization2?: number;
  GradualTransitionOptimization3?: number;
  OpenDetectionVoltage?: number;
  ShortDetectionVoltage?: number;
  CurrentGain?: number;
}
export type ChipTBS5266AExtendPropertyBaseEncoded = ChipTBS5266AExtendPropertyBase;
export interface ChipTBS5266AExtendProperty extends ChipTBS5266AExtendPropertyBase {
  '@_xsi:type'?: 'ChipTBS5266AExtendProperty';
}
export type ChipTBS5266AExtendPropertyEncoded = ChipTBS5266AExtendProperty;
