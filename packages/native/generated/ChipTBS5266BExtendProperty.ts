import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTBS5266BExtendPropertyBase: t.Type<
  ChipTBS5266BExtendPropertyBase,
  ChipTBS5266BExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENTH: common.Int32_47, // #3542
      REMOVEBADPOINTSREGLENGTH: common.Int32_6, // #3548
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #3550
      RemoveBadPointsRegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3546
      ChipLibVersion: common.UInt8, // #3552
      ShadowEliminationElectric: common.UInt8, // #3554
      BlankTime: common.UInt8, // #3566
      GhostEliminationGearSetting: common.UInt8, // #3578
      IsShadowingEnhancement: common.Bool, // #3590
      LowGrayCompsentionOne: common.UInt8, // #3602
      LowGrayCompsentionTwo: common.UInt8, // #3614
      LowAshColorCastCompensation3: common.UInt8, // #3626
      LowgrayBrightCompensationTime: common.UInt8, // #3638
      LowgrayBrightCompensationTimeEn: common.Bool, // #3650
      LowGrayBrightComps1: common.UInt8, // #3662
      CouplingOptimization1: common.UInt8, // #3675
      EnableCouplingToAdjust2: common.UInt8, // #3687
      EnableCouplingToAdjust3: common.UInt8, // #3699
      EnableCouplingToAdjust4: common.Bool, // #3711
      CouplingOptimization5: common.Bool, // #3723
      KneeVoltage: common.UInt8, // #3735
      CouplingOptimizationEnModel: common.UInt8, // #3747
      GradualTransitionOptimization2: common.UInt8, // #3759
      GradualTransitionOptimization3: common.UInt8, // #3772
      OpenDetectionVoltage: common.UInt8, // #3784
      ShortDetectionVoltage: common.UInt8, // #3796
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipTBS5266BExtendPropertyBase',
);
/**
 * Codec for {@link ChipTBS5266BExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTBS5266B.decompiled.cs:3541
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
export interface ChipTBS5266BExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipTBS5266BExtendProperty extends ChipTBS5266BExtendPropertyBase {
  '@_xsi:type'?: 'ChipTBS5266BExtendProperty';
}
export interface ChipTBS5266BExtendPropertyEncoded extends ChipTBS5266BExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTBS5266BExtendProperty';
}
