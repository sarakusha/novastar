import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipTBS5266AExtendProperty,
  ChipTBS5266AExtendPropertyEncoded,
} from './ChipTBS5266AExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTBS5266ARGBVExtendPropertyBase: t.Type<
  ChipTBS5266ARGBVExtendPropertyBase,
  ChipTBS5266ARGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENGTH: common.Int32_47, // #3882
      REGREMOVEBADPOINTSLENGTH: common.Int32_6, // #3884
      PWM_LUT_LENGTH: common.Int32_15, // #4156
      BitBase: common.UInt8_4,
    }),
    t.partial({
      RedProperty: ChipTBS5266AExtendProperty, // #3890
      GreenProperty: ChipTBS5266AExtendProperty, // #3892
      BlueProperty: ChipTBS5266AExtendProperty, // #3894
      VRedProperty: ChipTBS5266AExtendProperty, // #3896
      SpecialRegisterAddr: common.UInt32, // #3898
      IsUseNewModule: common.Bool, // #3900
      ChipLibVersion: common.UInt8, // #3902
      GrayPlus: common.Int32, // #3904
      ScanType: common.UInt8, // #3906
      RefNumPerVs: common.UInt8, // #3920
      Subfield: common.UInt8, // #3934
      RegFourteenBitFourteen: common.UInt8, // #3947
      RegZeroBitNineToEight: common.UInt8, // #3961
      SepTime: common.UInt8, // #3975
      ChnDegTime: common.UInt8, // #3989
      ChnPreDrv: common.UInt8, // #4003
      DisTime: common.UInt8, // #4017
      GclkFreqN: common.UInt8, // #4031
      GclkFreqM: common.UInt8, // #4045
      GclkFreqDIV: common.UInt8, // #4059
      GrayDepth: common.UInt8, // #4073
      DummyTime: common.UInt8, // #4088
      LowPowerMode: common.UInt8, // #4102
      PWMBitWidth: common.UInt8, // #4154
      PAMBitWidth: common.UInt8, // #4158
      MinPAM: common.UInt8, // #4160
      MaxPAM: common.UInt8, // #4172
      BitShift: common.UInt8, // #4184
      EnableOpenCircuitProtection: common.Bool, // #4196
      EnableShortCircuitProtection: common.Bool, // #4208
      IsAdvancedMode: common.Bool, // #4220
      IsOpenHighLightEffectiveMode: common.Bool, // #4232
      MGEnable: common.Bool, // #4244
      MG: common.UInt8, // #4256
      TestGrade: common.UInt16, // #4268
      GclkExpect: common.UInt8, // #4280
      SpecialDataLen: common.Int32, // #4292
      GradualTransitionOptimization1: common.UInt8,
    }),
  ],
  'ChipTBS5266ARGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipTBS5266ARGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTBS5266A.decompiled.cs:3881
 */
export const ChipTBS5266ARGBVExtendProperty: t.Type<
  ChipTBS5266ARGBVExtendProperty,
  ChipTBS5266ARGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTBS5266ARGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTBS5266ARGBVExtendProperty') }),
  ],
  'ChipTBS5266ARGBVExtendProperty',
);
export interface ChipTBS5266ARGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REGLENGTH: number;
  REGREMOVEBADPOINTSLENGTH: number;
  PWM_LUT_LENGTH: number;
  RedProperty?: ChipTBS5266AExtendProperty;
  GreenProperty?: ChipTBS5266AExtendProperty;
  BlueProperty?: ChipTBS5266AExtendProperty;
  VRedProperty?: ChipTBS5266AExtendProperty;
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
  GclkExpect?: number;
  SpecialDataLen?: number;
  GradualTransitionOptimization1?: number;
}
export interface ChipTBS5266ARGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REGLENGTH: number;
  REGREMOVEBADPOINTSLENGTH: number;
  PWM_LUT_LENGTH: number;
  RedProperty?: ChipTBS5266AExtendPropertyEncoded;
  GreenProperty?: ChipTBS5266AExtendPropertyEncoded;
  BlueProperty?: ChipTBS5266AExtendPropertyEncoded;
  VRedProperty?: ChipTBS5266AExtendPropertyEncoded;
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
  GclkExpect?: number;
  SpecialDataLen?: number;
  GradualTransitionOptimization1?: number;
}
export interface ChipTBS5266ARGBVExtendProperty extends ChipTBS5266ARGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipTBS5266ARGBVExtendProperty';
}
export interface ChipTBS5266ARGBVExtendPropertyEncoded extends ChipTBS5266ARGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTBS5266ARGBVExtendProperty';
}
