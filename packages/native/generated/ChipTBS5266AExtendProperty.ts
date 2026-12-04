import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTBS5266AExtendPropertyBase: t.Type<
  ChipTBS5266AExtendPropertyBase,
  ChipTBS5266AExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENTH: common.Int32_47, // #3605
      REMOVEBADPOINTSREGLENGTH: common.Int32_6, // #3611
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #3613
      RemoveBadPointsRegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3609
      ChipLibVersion: common.UInt8, // #3615
      ShadowEliminationElectric: common.UInt8, // #3617
      BlankTime: common.UInt8, // #3629
      OcclusionOptimizationOne: common.UInt8, // #3641
      OcclusionOptimizationTwo: common.Bool, // #3653
      LowGrayCompsentionOne: common.UInt8, // #3665
      LowGrayCompsentionTwo: common.UInt8, // #3677
      LowAshColorCastCompensation3: common.UInt8, // #3689
      LowgrayBrightCompensationTime: common.UInt8, // #3701
      LowGrayBrightComps1: common.UInt8, // #3713
      CouplingOptimization1: common.UInt8, // #3726
      EnableCouplingToAdjust2: common.UInt8, // #3738
      EnableCouplingToAdjust3: common.UInt8, // #3750
      KneeVoltage: common.UInt8, // #3762
      CouplingOptimizationEnModel: common.UInt8, // #3774
      GradualTransitionOptimization2: common.UInt8, // #3786
      GradualTransitionOptimization3: common.UInt8, // #3799
      OpenDetectionVoltage: common.UInt8, // #3811
      ShortDetectionVoltage: common.UInt8, // #3823
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipTBS5266AExtendPropertyBase',
);
/**
 * Codec for {@link ChipTBS5266AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTBS5266A.decompiled.cs:3604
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
export interface ChipTBS5266AExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipTBS5266AExtendProperty extends ChipTBS5266AExtendPropertyBase {
  '@_xsi:type'?: 'ChipTBS5266AExtendProperty';
}
export interface ChipTBS5266AExtendPropertyEncoded extends ChipTBS5266AExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTBS5266AExtendProperty';
}
