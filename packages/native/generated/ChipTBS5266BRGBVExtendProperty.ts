import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipTBS5266BExtendProperty,
  ChipTBS5266BExtendPropertyEncoded,
} from './ChipTBS5266BExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTBS5266BRGBVExtendPropertyBase: t.Type<
  ChipTBS5266BRGBVExtendPropertyBase,
  ChipTBS5266BRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENGTH: common.Int32_47, // #3878
      REGREMOVEBADPOINTSLENGTH: common.Int32_6, // #3880
      PWM_LUT_LENGTH: common.Int32_15, // #4133
      BitBase: common.UInt8_4,
    }),
    t.partial({
      RedProperty: ChipTBS5266BExtendProperty, // #3886
      GreenProperty: ChipTBS5266BExtendProperty, // #3888
      BlueProperty: ChipTBS5266BExtendProperty, // #3890
      VRedProperty: ChipTBS5266BExtendProperty, // #3892
      SpecialRegisterAddr: common.UInt32, // #3894
      IsUseNewModule: common.Bool, // #3896
      ChipLibVersion: common.UInt8, // #3898
      GrayPlus: common.Int32, // #3900
      ScanType: common.UInt8, // #3902
      RefNumPerVs: common.UInt8, // #3916
      Subfield: common.UInt8, // #3930
      RegFourteenBitFourteen: common.UInt8, // #3943
      RegZeroBitNineToEight: common.UInt8, // #3957
      SepTime: common.UInt8, // #3971
      ChnDegTime: common.UInt8, // #3985
      ChnPreDrv: common.UInt8, // #3987
      DisTime: common.UInt8, // #3989
      GclkFreqN: common.UInt8, // #4003
      GclkFreqM: common.UInt8, // #4017
      GclkFreqDIV: common.UInt8, // #4031
      GrayDepth: common.UInt8, // #4064
      LowPowerMode: common.UInt8, // #4079
      PWMBitWidth: common.UInt8, // #4131
      PAMBitWidth: common.UInt8, // #4135
      MinPAM: common.UInt8, // #4137
      MaxPAM: common.UInt8, // #4149
      BitShift: common.UInt8, // #4161
      EnableOpenCircuitProtection: common.Bool, // #4173
      EnableShortCircuitProtection: common.Bool, // #4185
      IsAdvancedMode: common.Bool, // #4197
      IsOpenHighLightEffectiveMode: common.Bool, // #4209
      MGEnable: common.Bool, // #4221
      MG: common.UInt8, // #4233
      TestGrade: common.UInt16, // #4245
      SpecialDataLen: common.Int32, // #4257
      GradualTransitionOptimization1: common.UInt8, // #4259
      PointDetectParameter, // #4352
      IsNeedConfigureReg: common.Bool, // #4354
      DummyTime: common.UInt8,
    }),
  ],
  'ChipTBS5266BRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipTBS5266BRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTBS5266B.decompiled.cs:3875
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
  PointDetectParameter?: PointDetectParameter;
  IsNeedConfigureReg?: boolean;
  DummyTime?: number;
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
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
  IsNeedConfigureReg?: boolean;
  DummyTime?: number;
}
export interface ChipTBS5266BRGBVExtendProperty extends ChipTBS5266BRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipTBS5266BRGBVExtendProperty';
}
export interface ChipTBS5266BRGBVExtendPropertyEncoded extends ChipTBS5266BRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTBS5266BRGBVExtendProperty';
}
