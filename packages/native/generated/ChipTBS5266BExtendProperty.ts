import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipTBS5266BExtendPropertyBase: t.Type<
  ChipTBS5266BExtendPropertyBase,
  ChipTBS5266BExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENTH: common.Int32_47, // #3490
      REMOVEBADPOINTSREGLENGTH: common.Int32_6, // #3496
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #3498
      RemoveBadPointsRegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3494
      ChipLibVersion: common.UInt8, // #3500
      ShadowEliminationElectric: common.UInt8, // #3502
      BlankTime: common.UInt8, // #3514
      GhostEliminationGearSetting: common.UInt8, // #3526
      IsShadowingEnhancement: common.Bool, // #3538
      LowGrayCompsentionOne: common.UInt8, // #3550
      LowGrayCompsentionTwo: common.UInt8, // #3562
      LowAshColorCastCompensation3: common.UInt8, // #3574
      LowgrayBrightCompensationTime: common.UInt8, // #3586
      LowgrayBrightCompensationTimeEn: common.Bool, // #3598
      LowGrayBrightComps1: common.UInt8, // #3610
      CouplingOptimization1: common.UInt8, // #3623
      EnableCouplingToAdjust2: common.UInt8, // #3635
      EnableCouplingToAdjust3: common.UInt8, // #3647
      EnableCouplingToAdjust4: common.Bool, // #3659
      CouplingOptimization5: common.Bool, // #3671
      KneeVoltage: common.UInt8, // #3683
      CouplingOptimizationEnModel: common.UInt8, // #3695
      GradualTransitionOptimization2: common.UInt8, // #3707
      GradualTransitionOptimization3: common.UInt8, // #3720
      OpenDetectionVoltage: common.UInt8, // #3732
      ShortDetectionVoltage: common.UInt8, // #3744
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipTBS5266BExtendPropertyBase',
);
/**
 * Codec for {@link ChipTBS5266BExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTBS5266B.decompiled.cs:3489
 */
export const ChipTBS5266BExtendProperty: t.Type<
  ChipTBS5266BExtendProperty,
  ChipTBS5266BExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTBS5266BExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTBS5266BExtendProperty') }),
  ],
  'ChipTBS5266BExtendProperty',
);
export interface ChipTBS5266BExtendPropertyBase extends ChipBaseExtendPropey {
  REGLENTH: number;
  REMOVEBADPOINTSREGLENGTH: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RegValue: number[];
  RemoveBadPointsRegValue: number[];
  ShadowEliminationElectric?: number;
  BlankTime?: number;
  GhostEliminationGearSetting?: number;
  IsShadowingEnhancement?: boolean;
  LowGrayCompsentionOne?: number;
  LowGrayCompsentionTwo?: number;
  LowAshColorCastCompensation3?: number;
  LowgrayBrightCompensationTime?: number;
  LowgrayBrightCompensationTimeEn?: boolean;
  LowGrayBrightComps1?: number;
  CouplingOptimization1?: number;
  EnableCouplingToAdjust2?: number;
  EnableCouplingToAdjust3?: number;
  EnableCouplingToAdjust4?: boolean;
  CouplingOptimization5?: boolean;
  KneeVoltage?: number;
  CouplingOptimizationEnModel?: number;
  GradualTransitionOptimization2?: number;
  GradualTransitionOptimization3?: number;
  OpenDetectionVoltage?: number;
  ShortDetectionVoltage?: number;
  CurrentGain?: number;
}
export type ChipTBS5266BExtendPropertyBaseEncoded = ChipTBS5266BExtendPropertyBase;
export interface ChipTBS5266BExtendProperty extends ChipTBS5266BExtendPropertyBase {
  '@_xsi:type'?: 'ChipTBS5266BExtendProperty';
}
export type ChipTBS5266BExtendPropertyEncoded = ChipTBS5266BExtendProperty;
