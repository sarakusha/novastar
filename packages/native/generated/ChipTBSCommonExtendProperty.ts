import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTBSCommonExtendPropertyBase: t.Type<
  ChipTBSCommonExtendPropertyBase,
  ChipTBSCommonExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENTH: common.Int32_128, // #3629
      REMOVEBADPOINTSREGLENGTH: common.Int32_6, // #3635
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #3637
      RemoveBadPointsRegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3633
      ChipLibVersion: common.UInt8, // #3639
      ShadowEliminationElectric: common.UInt8, // #3641
      BlankTime: common.UInt8, // #3653
      GhostEliminationGearSetting: common.UInt8, // #3665
      IsShadowingEnhancement: common.Bool, // #3677
      LowGrayCompsentionOne: common.UInt8, // #3689
      LowGrayCompsentionTwo: common.UInt8, // #3701
      LowAshColorCastCompensation3: common.UInt8, // #3713
      LowgrayBrightCompensationTime: common.UInt8, // #3725
      LowgrayBrightCompensationTimeEn: common.Bool, // #3737
      LowGrayBrightComps1: common.UInt8, // #3749
      CouplingOptimization1: common.UInt8, // #3762
      EnableCouplingToAdjust2: common.UInt8, // #3774
      EnableCouplingToAdjust3: common.UInt8, // #3786
      EnableCouplingToAdjust4: common.Bool, // #3798
      CouplingOptimization5: common.Bool, // #3810
      KneeVoltage: common.UInt8, // #3822
      CouplingOptimizationEnModel: common.UInt8, // #3834
      GradualTransitionOptimization2: common.UInt8, // #3846
      GradualTransitionOptimization3: common.UInt8, // #3859
      OpenDetectionVoltage: common.UInt8, // #3871
      ShortDetectionVoltage: common.UInt8, // #3883
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipTBSCommonExtendPropertyBase',
);
/**
 * Codec for {@link ChipTBSCommonExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTBS5266Common.decompiled.cs:3628
 */
export const ChipTBSCommonExtendProperty: t.Type<
  ChipTBSCommonExtendProperty,
  ChipTBSCommonExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTBSCommonExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTBSCommonExtendProperty') }),
  ],
  'ChipTBSCommonExtendProperty',
);
export interface ChipTBSCommonExtendPropertyBase extends ChipBaseExtendPropey {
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
export interface ChipTBSCommonExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipTBSCommonExtendProperty extends ChipTBSCommonExtendPropertyBase {
  '@_xsi:type'?: 'ChipTBSCommonExtendProperty';
}
export interface ChipTBSCommonExtendPropertyEncoded extends ChipTBSCommonExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTBSCommonExtendProperty';
}
