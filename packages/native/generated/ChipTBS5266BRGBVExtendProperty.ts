import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipTBS5266BExtendProperty,
  ChipTBS5266BExtendPropertyEncoded,
} from './ChipTBS5266BExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTBS5266BRGBVExtendPropertyBase: t.Type<
  ChipTBS5266BRGBVExtendPropertyBase,
  ChipTBS5266BRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENGTH: common.Int32_47, // #3824
      REGREMOVEBADPOINTSLENGTH: common.Int32_6, // #3826
      PWM_LUT_LENGTH: common.Int32_15, // #4117
      BitBase: common.UInt8_4,
    }),
    t.partial({
      RedProperty: ChipTBS5266BExtendProperty, // #3832
      GreenProperty: ChipTBS5266BExtendProperty, // #3834
      BlueProperty: ChipTBS5266BExtendProperty, // #3836
      VRedProperty: ChipTBS5266BExtendProperty, // #3838
      SpecialRegisterAddr: common.UInt32, // #3840
      IsUseNewModule: common.Bool, // #3842
      ChipLibVersion: common.UInt8, // #3844
      GrayPlus: common.Int32, // #3846
      ScanType: common.UInt8, // #3848
      RefNumPerVs: common.UInt8, // #3862
      Subfield: common.UInt8, // #3876
      RegFourteenBitFourteen: common.UInt8, // #3889
      RegZeroBitNineToEight: common.UInt8, // #3903
      SepTime: common.UInt8, // #3917
      ChnDegTime: common.UInt8, // #3931
      ChnPreDrv: common.UInt8, // #3945
      DisTime: common.UInt8, // #3959
      GclkFreqN: common.UInt8, // #3973
      GclkFreqM: common.UInt8, // #3987
      GclkFreqDIV: common.UInt8, // #4001
      GrayDepth: common.UInt8, // #4034
      DummyTime: common.UInt8, // #4049
      LowPowerMode: common.UInt8, // #4063
      PWMBitWidth: common.UInt8, // #4115
      PAMBitWidth: common.UInt8, // #4119
      MinPAM: common.UInt8, // #4121
      MaxPAM: common.UInt8, // #4133
      BitShift: common.UInt8, // #4145
      EnableOpenCircuitProtection: common.Bool, // #4157
      EnableShortCircuitProtection: common.Bool, // #4169
      IsAdvancedMode: common.Bool, // #4181
      IsOpenHighLightEffectiveMode: common.Bool, // #4193
      MGEnable: common.Bool, // #4205
      MG: common.UInt8, // #4217
      TestGrade: common.UInt16, // #4229
      SpecialDataLen: common.Int32, // #4241
      GradualTransitionOptimization1: common.UInt8,
    }),
  ],
  'ChipTBS5266BRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipTBS5266BRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTBS5266B.decompiled.cs:3823
 */
export const ChipTBS5266BRGBVExtendProperty: t.Type<
  ChipTBS5266BRGBVExtendProperty,
  ChipTBS5266BRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTBS5266BRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTBS5266BRGBVExtendProperty') }),
  ],
  'ChipTBS5266BRGBVExtendProperty',
);
export interface ChipTBS5266BRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REGLENGTH: number;
  REGREMOVEBADPOINTSLENGTH: number;
  PWM_LUT_LENGTH: number;
  RedProperty?: ChipTBS5266BExtendProperty;
  GreenProperty?: ChipTBS5266BExtendProperty;
  BlueProperty?: ChipTBS5266BExtendProperty;
  VRedProperty?: ChipTBS5266BExtendProperty;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  GrayPlus?: number;
  ScanType?: number;
  RefNumPerVs?: number;
  Subfield?: number;
  RegFourteenBitFourteen?: number;
  RegZeroBitNineToEight?: number;
  SepTime?: number;
  ChnDegTime?: number;
  ChnPreDrv?: number;
  DisTime?: number;
  GclkFreqN?: number;
  GclkFreqM?: number;
  GclkFreqDIV?: number;
  GrayDepth?: number;
  DummyTime?: number;
  LowPowerMode?: number;
  PWMBitWidth?: number;
  PAMBitWidth?: number;
  BitBase: number;
  MinPAM?: number;
  MaxPAM?: number;
  BitShift?: number;
  EnableOpenCircuitProtection?: boolean;
  EnableShortCircuitProtection?: boolean;
  IsAdvancedMode?: boolean;
  IsOpenHighLightEffectiveMode?: boolean;
  MGEnable?: boolean;
  MG?: number;
  TestGrade?: number;
  SpecialDataLen?: number;
  GradualTransitionOptimization1?: number;
}
export interface ChipTBS5266BRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REGLENGTH: number;
  REGREMOVEBADPOINTSLENGTH: number;
  PWM_LUT_LENGTH: number;
  RedProperty?: ChipTBS5266BExtendPropertyEncoded;
  GreenProperty?: ChipTBS5266BExtendPropertyEncoded;
  BlueProperty?: ChipTBS5266BExtendPropertyEncoded;
  VRedProperty?: ChipTBS5266BExtendPropertyEncoded;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  GrayPlus?: number;
  ScanType?: number;
  RefNumPerVs?: number;
  Subfield?: number;
  RegFourteenBitFourteen?: number;
  RegZeroBitNineToEight?: number;
  SepTime?: number;
  ChnDegTime?: number;
  ChnPreDrv?: number;
  DisTime?: number;
  GclkFreqN?: number;
  GclkFreqM?: number;
  GclkFreqDIV?: number;
  GrayDepth?: number;
  DummyTime?: number;
  LowPowerMode?: number;
  PWMBitWidth?: number;
  PAMBitWidth?: number;
  BitBase: number;
  MinPAM?: number;
  MaxPAM?: number;
  BitShift?: number;
  EnableOpenCircuitProtection?: boolean;
  EnableShortCircuitProtection?: boolean;
  IsAdvancedMode?: boolean;
  IsOpenHighLightEffectiveMode?: boolean;
  MGEnable?: boolean;
  MG?: number;
  TestGrade?: number;
  SpecialDataLen?: number;
  GradualTransitionOptimization1?: number;
}
export interface ChipTBS5266BRGBVExtendProperty extends ChipTBS5266BRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipTBS5266BRGBVExtendProperty';
}
export interface ChipTBS5266BRGBVExtendPropertyEncoded extends ChipTBS5266BRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTBS5266BRGBVExtendProperty';
}
