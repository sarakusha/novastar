import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipTBS5266AExtendProperty,
  ChipTBS5266AExtendPropertyEncoded,
} from './ChipTBS5266AExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTBS5266ARGBVExtendPropertyBase: t.Type<
  ChipTBS5266ARGBVExtendPropertyBase,
  ChipTBS5266ARGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENGTH: common.Int32_47, // #3905
      REGREMOVEBADPOINTSLENGTH: common.Int32_6, // #3907
      PWM_LUT_LENGTH: common.Int32_15, // #4141
      BitBase: common.UInt8_4,
    }),
    t.partial({
      RedProperty: ChipTBS5266AExtendProperty, // #3913
      GreenProperty: ChipTBS5266AExtendProperty, // #3915
      BlueProperty: ChipTBS5266AExtendProperty, // #3917
      VRedProperty: ChipTBS5266AExtendProperty, // #3919
      SpecialRegisterAddr: common.UInt32, // #3921
      IsUseNewModule: common.Bool, // #3923
      ChipLibVersion: common.UInt8, // #3925
      GrayPlus: common.Int32, // #3927
      ScanType: common.UInt8, // #3929
      RefNumPerVs: common.UInt8, // #3943
      Subfield: common.UInt8, // #3957
      RegFourteenBitFourteen: common.UInt8, // #3970
      RegZeroBitNineToEight: common.UInt8, // #3984
      SepTime: common.UInt8, // #3998
      ChnDegTime: common.UInt8, // #4012
      ChnPreDrv: common.UInt8, // #4014
      DisTime: common.UInt8, // #4016
      GclkFreqN: common.UInt8, // #4030
      GclkFreqM: common.UInt8, // #4044
      GclkFreqDIV: common.UInt8, // #4058
      GrayDepth: common.UInt8, // #4072
      LowPowerMode: common.UInt8, // #4087
      PWMBitWidth: common.UInt8, // #4139
      PAMBitWidth: common.UInt8, // #4143
      MinPAM: common.UInt8, // #4145
      MaxPAM: common.UInt8, // #4157
      BitShift: common.UInt8, // #4169
      EnableOpenCircuitProtection: common.Bool, // #4181
      EnableShortCircuitProtection: common.Bool, // #4193
      IsAdvancedMode: common.Bool, // #4205
      IsOpenHighLightEffectiveMode: common.Bool, // #4217
      MGEnable: common.Bool, // #4229
      MG: common.UInt8, // #4241
      TestGrade: common.UInt16, // #4253
      GclkExpect: common.UInt8, // #4265
      SpecialDataLen: common.Int32, // #4277
      GradualTransitionOptimization1: common.UInt8, // #4279
      PointDetectParameter, // #4372
      IsNeedConfigureReg: common.Bool, // #4374
      DummyTime: common.UInt8,
    }),
  ],
  'ChipTBS5266ARGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipTBS5266ARGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTBS5266A.decompiled.cs:3902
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
  PointDetectParameter?: PointDetectParameter;
  IsNeedConfigureReg?: boolean;
  DummyTime?: number;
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
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
  IsNeedConfigureReg?: boolean;
  DummyTime?: number;
}
export interface ChipTBS5266ARGBVExtendProperty extends ChipTBS5266ARGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipTBS5266ARGBVExtendProperty';
}
export interface ChipTBS5266ARGBVExtendPropertyEncoded extends ChipTBS5266ARGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTBS5266ARGBVExtendProperty';
}
