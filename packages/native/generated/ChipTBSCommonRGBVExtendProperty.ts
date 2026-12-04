import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipTBSCommonExtendProperty } from './ChipTBSCommonExtendProperty'; // import
export const ChipTBSCommonRGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENGTH: common.Int32_128, // #3963
      REGREMOVEBADPOINTSLENGTH: common.Int32_6, // #3965
      PWM_LUT_LENGTH: common.Int32_15, // #4220
      BitBase: common.UInt8_4,
    }),
    t.partial({
      RedProperty: ChipTBSCommonExtendProperty, // #3971
      GreenProperty: ChipTBSCommonExtendProperty, // #3973
      BlueProperty: ChipTBSCommonExtendProperty, // #3975
      VRedProperty: ChipTBSCommonExtendProperty, // #3977
      SpecialRegisterAddr: common.UInt32, // #3979
      IsUseNewModule: common.Bool, // #3981
      ChipLibVersion: common.UInt8, // #3983
      GrayPlus: common.Int32, // #3985
      ScanType: common.UInt8, // #3987
      RefNumPerVs: common.UInt8, // #4001
      Subfield: common.UInt8, // #4015
      RegFourteenBitFourteen: common.UInt8, // #4028
      RegZeroBitNineToEight: common.UInt8, // #4040
      SepTime: common.UInt8, // #4052
      ChnDegTime: common.UInt8, // #4066
      ChnPreDrv: common.UInt8, // #4080
      DisTime: common.UInt8, // #4094
      GclkFreqN: common.UInt8, // #4108
      GclkFreqM: common.UInt8, // #4120
      GclkFreqDIV: common.UInt8, // #4132
      GrayDepth: common.UInt8, // #4155
      DummyTime: common.UInt8, // #4168
      LowPowerMode: common.Bool, // #4182
      NormalMode: common.Bool, // #4200
      PWMBitWidth: common.UInt8, // #4218
      PAMBitWidth: common.UInt8, // #4222
      MinPAM: common.UInt8, // #4224
      MaxPAM: common.UInt8, // #4236
      BitShift: common.UInt8, // #4248
      EnableOpenCircuitProtection: common.Bool, // #4260
      EnableShortCircuitProtection: common.Bool, // #4272
      IsAdvancedMode: common.Bool, // #4284
      IsOpenHighLightEffectiveMode: common.Bool, // #4296
      MGEnable: common.Bool, // #4308
      MG: common.UInt8, // #4320
      TestGrade: common.UInt16, // #4332
      SpecialDataLen: common.Int32, // #4344
      GradualTransitionOptimization1: common.UInt8,
    }),
  ],
  'ChipTBSCommonRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipTBSCommonRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTBS5266Common.decompiled.cs:3960
 */
export const ChipTBSCommonRGBVExtendProperty = t.intersection(
  [
    ChipTBSCommonRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTBSCommonRGBVExtendProperty') }),
  ],
  'ChipTBSCommonRGBVExtendProperty',
);
export interface ChipTBSCommonRGBVExtendProperty extends t.TypeOf<
  typeof ChipTBSCommonRGBVExtendProperty
> {
  RedProperty?: ChipTBSCommonExtendProperty;
  GreenProperty?: ChipTBSCommonExtendProperty;
  BlueProperty?: ChipTBSCommonExtendProperty;
  VRedProperty?: ChipTBSCommonExtendProperty;
}
