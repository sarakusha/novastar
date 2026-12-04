import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipTBSCommonExtendPropertyBase = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTBS5266Common.decompiled.cs:3626
 */
export const ChipTBSCommonExtendProperty = t.intersection(
  [
    ChipTBSCommonExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTBSCommonExtendProperty') }),
  ],
  'ChipTBSCommonExtendProperty',
);
export interface ChipTBSCommonExtendProperty extends t.TypeOf<typeof ChipTBSCommonExtendProperty> {}
