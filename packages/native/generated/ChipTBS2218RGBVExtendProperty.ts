import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipTBS2218ExtendProperty } from './ChipTBS2218ExtendProperty'; // import
export const ChipTBS2218RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENGTH: common.Int32_49, // #3662
      REGREMOVEBADPOINTSLENGTH: common.Int32_6, // #3664
      PWM_LUT_LENGTH: common.Int32_15, // #3901
      BitBase: common.UInt8_4,
    }),
    t.partial({
      RedProperty: ChipTBS2218ExtendProperty, // #3670
      GreenProperty: ChipTBS2218ExtendProperty, // #3672
      BlueProperty: ChipTBS2218ExtendProperty, // #3674
      VRedProperty: ChipTBS2218ExtendProperty, // #3676
      SpecialRegisterAddr: common.UInt32, // #3678
      IsUseNewModule: common.Bool, // #3680
      ChipLibVersion: common.UInt8, // #3682
      GrayPlus: common.Int32, // #3684
      ScanType: common.UInt8, // #3686
      RefNumPerVs: common.UInt8, // #3700
      Subfield: common.UInt8, // #3714
      SepTime: common.UInt8, // #3728
      ChnDegTime: common.UInt8, // #3742
      ChnPreDrv: common.UInt8, // #3756
      DisTime: common.UInt8, // #3770
      GclkFreqN: common.UInt8, // #3784
      GclkFreqM: common.UInt8, // #3798
      GclkFreqP: common.UInt8, // #3812
      GrayTime: common.UInt8, // #3826
      GrayDepth: common.UInt8, // #3846
      GrayDepthEx: common.UInt8, // #3861
      DummyTime: common.UInt8, // #3875
      PWMBitWidth: common.UInt8, // #3889
      PAMBitWidth: common.UInt8, // #3913
      MinPAM: common.UInt8, // #3915
      MaxPAM: common.UInt8, // #3927
      BitShift: common.UInt8, // #3939
      ScreenEnergySaving: common.UInt8, // #3951
      EnableOpenCircuitProtection: common.Bool, // #4009
      IsAdvancedMode: common.Bool, // #4021
      IsOpenHighLightEffectiveMode: common.Bool, // #4033
      MGEnable: common.Bool, // #4045
      MG: common.UInt8, // #4057
      GradualTransitionOptimization1: common.UInt8, // #4069
      CouplingOptimizationTwo: common.UInt16, // #4082
      TestGrade: common.UInt16, // #4094
      SpecialDataLen: common.Int32, // #4106
      GclkExpect: common.UInt8,
    }),
  ],
  'ChipTBS2218RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipTBS2218RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTBS2218.decompiled.cs:3655
 */
export const ChipTBS2218RGBVExtendProperty = t.intersection(
  [
    ChipTBS2218RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTBS2218RGBVExtendProperty') }),
  ],
  'ChipTBS2218RGBVExtendProperty',
);
export interface ChipTBS2218RGBVExtendProperty extends t.TypeOf<
  typeof ChipTBS2218RGBVExtendProperty
> {
  RedProperty?: ChipTBS2218ExtendProperty;
  GreenProperty?: ChipTBS2218ExtendProperty;
  BlueProperty?: ChipTBS2218ExtendProperty;
  VRedProperty?: ChipTBS2218ExtendProperty;
}
