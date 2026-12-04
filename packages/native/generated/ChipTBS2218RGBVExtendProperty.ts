import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipTBS2218ExtendProperty,
  ChipTBS2218ExtendPropertyEncoded,
} from './ChipTBS2218ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTBS2218RGBVExtendPropertyBase: t.Type<
  ChipTBS2218RGBVExtendPropertyBase,
  ChipTBS2218RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENGTH: common.Int32_49, // #3682
      REGREMOVEBADPOINTSLENGTH: common.Int32_6, // #3684
      PWM_LUT_LENGTH: common.Int32_15, // #3883
      BitBase: common.UInt8_4,
    }),
    t.partial({
      RedProperty: ChipTBS2218ExtendProperty, // #3690
      GreenProperty: ChipTBS2218ExtendProperty, // #3692
      BlueProperty: ChipTBS2218ExtendProperty, // #3694
      VRedProperty: ChipTBS2218ExtendProperty, // #3696
      SpecialRegisterAddr: common.UInt32, // #3698
      IsUseNewModule: common.Bool, // #3700
      ChipLibVersion: common.UInt8, // #3702
      GrayPlus: common.Int32, // #3704
      ScanType: common.UInt8, // #3706
      RefNumPerVs: common.UInt8, // #3720
      Subfield: common.UInt8, // #3734
      SepTime: common.UInt8, // #3748
      ChnDegTime: common.UInt8, // #3762
      ChnPreDrv: common.UInt8, // #3764
      DisTime: common.UInt8, // #3766
      GclkFreqN: common.UInt8, // #3780
      GclkFreqM: common.UInt8, // #3794
      GclkFreqP: common.UInt8, // #3808
      GrayTime: common.UInt8, // #3822
      GrayDepth: common.UInt8, // #3842
      GrayDepthEx: common.UInt8, // #3857
      PWMBitWidth: common.UInt8, // #3871
      PAMBitWidth: common.UInt8, // #3895
      MinPAM: common.UInt8, // #3897
      MaxPAM: common.UInt8, // #3909
      BitShift: common.UInt8, // #3921
      ScreenEnergySaving: common.UInt8, // #3933
      EnableOpenCircuitProtection: common.Bool, // #3991
      IsAdvancedMode: common.Bool, // #4003
      IsOpenHighLightEffectiveMode: common.Bool, // #4015
      MGEnable: common.Bool, // #4027
      MG: common.UInt8, // #4039
      GradualTransitionOptimization1: common.UInt8, // #4051
      CouplingOptimizationTwo: common.UInt16, // #4064
      TestGrade: common.UInt16, // #4076
      SpecialDataLen: common.Int32, // #4088
      GclkExpect: common.UInt8, // #4170
      PointDetectParameter, // #4182
      IsNeedConfigureReg: common.Bool, // #4184
      DummyTime: common.UInt8,
    }),
  ],
  'ChipTBS2218RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipTBS2218RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTBS2218.decompiled.cs:3675
 */
export const ChipTBS2218RGBVExtendProperty: t.Type<
  ChipTBS2218RGBVExtendProperty,
  ChipTBS2218RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTBS2218RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTBS2218RGBVExtendProperty') }),
  ],
  'ChipTBS2218RGBVExtendProperty',
);
export interface ChipTBS2218RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REGLENGTH: number;
  REGREMOVEBADPOINTSLENGTH: number;
  PWM_LUT_LENGTH: number;
  RedProperty?: ChipTBS2218ExtendProperty;
  GreenProperty?: ChipTBS2218ExtendProperty;
  BlueProperty?: ChipTBS2218ExtendProperty;
  VRedProperty?: ChipTBS2218ExtendProperty;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  GrayPlus?: number;
  ScanType?: number;
  RefNumPerVs?: number;
  Subfield?: number;
  SepTime?: number;
  ChnDegTime?: number;
  ChnPreDrv?: number;
  DisTime?: number;
  GclkFreqN?: number;
  GclkFreqM?: number;
  GclkFreqP?: number;
  GrayTime?: number;
  GrayDepth?: number;
  GrayDepthEx?: number;
  PWMBitWidth?: number;
  PAMBitWidth?: number;
  BitBase: number;
  MinPAM?: number;
  MaxPAM?: number;
  BitShift?: number;
  ScreenEnergySaving?: number;
  EnableOpenCircuitProtection?: boolean;
  IsAdvancedMode?: boolean;
  IsOpenHighLightEffectiveMode?: boolean;
  MGEnable?: boolean;
  MG?: number;
  GradualTransitionOptimization1?: number;
  CouplingOptimizationTwo?: number;
  TestGrade?: number;
  SpecialDataLen?: number;
  GclkExpect?: number;
  PointDetectParameter?: PointDetectParameter;
  IsNeedConfigureReg?: boolean;
  DummyTime?: number;
}
export interface ChipTBS2218RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REGLENGTH: number;
  REGREMOVEBADPOINTSLENGTH: number;
  PWM_LUT_LENGTH: number;
  RedProperty?: ChipTBS2218ExtendPropertyEncoded;
  GreenProperty?: ChipTBS2218ExtendPropertyEncoded;
  BlueProperty?: ChipTBS2218ExtendPropertyEncoded;
  VRedProperty?: ChipTBS2218ExtendPropertyEncoded;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  GrayPlus?: number;
  ScanType?: number;
  RefNumPerVs?: number;
  Subfield?: number;
  SepTime?: number;
  ChnDegTime?: number;
  ChnPreDrv?: number;
  DisTime?: number;
  GclkFreqN?: number;
  GclkFreqM?: number;
  GclkFreqP?: number;
  GrayTime?: number;
  GrayDepth?: number;
  GrayDepthEx?: number;
  PWMBitWidth?: number;
  PAMBitWidth?: number;
  BitBase: number;
  MinPAM?: number;
  MaxPAM?: number;
  BitShift?: number;
  ScreenEnergySaving?: number;
  EnableOpenCircuitProtection?: boolean;
  IsAdvancedMode?: boolean;
  IsOpenHighLightEffectiveMode?: boolean;
  MGEnable?: boolean;
  MG?: number;
  GradualTransitionOptimization1?: number;
  CouplingOptimizationTwo?: number;
  TestGrade?: number;
  SpecialDataLen?: number;
  GclkExpect?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
  IsNeedConfigureReg?: boolean;
  DummyTime?: number;
}
export interface ChipTBS2218RGBVExtendProperty extends ChipTBS2218RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipTBS2218RGBVExtendProperty';
}
export interface ChipTBS2218RGBVExtendPropertyEncoded extends ChipTBS2218RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTBS2218RGBVExtendProperty';
}
