import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipCFD8385ExtendProperty } from './ChipCFD8385ExtendProperty'; // import
export const ChipCFD8385RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD8385ExtendProperty, // #3584
      GreenProperty: ChipCFD8385ExtendProperty, // #3586
      BlueProperty: ChipCFD8385ExtendProperty, // #3588
      VRedProperty: ChipCFD8385ExtendProperty, // #3590
      GclkToDclkNum: common.UInt8, // #3602
      IsOverflowValue: common.Bool, // #3614
      SubField: common.UInt8, // #3646
      GrayDepth: common.UInt8, // #3667
      IsAdvancedMode: common.Bool, // #3681
      DataBit: common.UInt8, // #3693
      TrueGrayDepth: common.UInt8, // #3705
      CFDSpecialShift: common.UInt8, // #3717
      IsUseNewModule: common.Bool, // #3729
      PLLFreqDivision: common.UInt8, // #3731
      PLLFreqDoubling: common.UInt8, // #3745
      GrayClkSelect: common.UInt8, // #3759
      DataByteSys: common.UInt8, // #3773
      FirstDataLen: common.Int32, // #3858
      FirstStartIndex: common.Int32, // #3860
      FirstRegisterAddr: common.Int32, // #3862
      SecondDataLen: common.Int32, // #3864
      SecondStartIndex: common.Int32, // #3866
      SecondRegisterAddr: common.Int32, // #3868
      ThirdDataLen: common.Int32, // #3870
      ThirdDataStartIndex: common.Int32, // #3872
      ThirdRegisterAddr: common.Int32, // #3874
      FourthDataLen: common.Int32, // #3876
      FourthStartIndex: common.Int32, // #3878
      FourthRegisterAddr: common.Int32, // #3880
      FifthDataLen: common.Int32, // #3882
      FifthStartIndex: common.Int32, // #3884
      FifthRegisterAddr: common.Int32, // #3886
      SixthDataLen: common.Int32, // #3888
      SixthStartIndex: common.Int32, // #3890
      SixthRegisterAddr: common.Int32, // #3892
      SpecialDataLen: common.Int32, // #3894
      SpecialRegisterAddr: common.UInt32, // #3896
    }),
  ],
  'ChipCFD8385RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD8385RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD8385.decompiled.cs:3579
 */
export const ChipCFD8385RGBVExtendProperty = t.intersection(
  [
    ChipCFD8385RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD8385RGBVExtendProperty') }),
  ],
  'ChipCFD8385RGBVExtendProperty',
);
export interface ChipCFD8385RGBVExtendProperty extends t.TypeOf<
  typeof ChipCFD8385RGBVExtendProperty
> {
  RedProperty?: ChipCFD8385ExtendProperty;
  GreenProperty?: ChipCFD8385ExtendProperty;
  BlueProperty?: ChipCFD8385ExtendProperty;
  VRedProperty?: ChipCFD8385ExtendProperty;
}
