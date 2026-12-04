import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCFD8385ExtendProperty,
  ChipCFD8385ExtendPropertyEncoded,
} from './ChipCFD8385ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD8385RGBVExtendPropertyBase: t.Type<
  ChipCFD8385RGBVExtendPropertyBase,
  ChipCFD8385RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD8385ExtendProperty, // #3623
      GreenProperty: ChipCFD8385ExtendProperty, // #3625
      BlueProperty: ChipCFD8385ExtendProperty, // #3627
      VRedProperty: ChipCFD8385ExtendProperty, // #3629
      IsOpenLowGrayOptimize: common.Bool, // #3643
      GclkToDclkNum: common.UInt8, // #3655
      IsOverflowValue: common.Bool, // #3667
      SubField: common.UInt8, // #3699
      GrayDepth: common.UInt8, // #3720
      IsAdvancedMode: common.Bool, // #3734
      DataBit: common.UInt8, // #3746
      TrueGrayDepth: common.UInt8, // #3758
      CFDSpecialShift: common.UInt16, // #3770
      IsUseNewModule: common.Bool, // #3782
      PLLFreqDivision: common.UInt8, // #3784
      PLLFreqDoubling: common.UInt8, // #3798
      GrayClkSelect: common.UInt8, // #3812
      DataByteSys: common.UInt8, // #3826
      FirstDataLen: common.Int32, // #3911
      FirstStartIndex: common.Int32, // #3913
      FirstRegisterAddr: common.Int32, // #3915
      SecondDataLen: common.Int32, // #3917
      SecondStartIndex: common.Int32, // #3919
      SecondRegisterAddr: common.Int32, // #3921
      ThirdDataLen: common.Int32, // #3923
      ThirdDataStartIndex: common.Int32, // #3925
      ThirdRegisterAddr: common.Int32, // #3927
      FourthDataLen: common.Int32, // #3929
      FourthStartIndex: common.Int32, // #3931
      FourthRegisterAddr: common.Int32, // #3933
      FifthDataLen: common.Int32, // #3935
      FifthStartIndex: common.Int32, // #3937
      FifthRegisterAddr: common.Int32, // #3939
      SixthDataLen: common.Int32, // #3941
      SixthStartIndex: common.Int32, // #3943
      SixthRegisterAddr: common.Int32, // #3945
      SpecialDataLen: common.Int32, // #3947
      SpecialRegisterAddr: common.UInt32, // #3949
    }),
  ],
  'ChipCFD8385RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD8385RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD8385.decompiled.cs:3620
 */
export const ChipCFD8385RGBVExtendProperty: t.Type<
  ChipCFD8385RGBVExtendProperty,
  ChipCFD8385RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD8385RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD8385RGBVExtendProperty') }),
  ],
  'ChipCFD8385RGBVExtendProperty',
);
export interface ChipCFD8385RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCFD8385ExtendProperty;
  GreenProperty?: ChipCFD8385ExtendProperty;
  BlueProperty?: ChipCFD8385ExtendProperty;
  VRedProperty?: ChipCFD8385ExtendProperty;
  IsOpenLowGrayOptimize?: boolean;
  GclkToDclkNum?: number;
  IsOverflowValue?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  DataBit?: number;
  TrueGrayDepth?: number;
  CFDSpecialShift?: number;
  IsUseNewModule?: boolean;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
  GrayClkSelect?: number;
  DataByteSys?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  FifthDataLen?: number;
  FifthStartIndex?: number;
  FifthRegisterAddr?: number;
  SixthDataLen?: number;
  SixthStartIndex?: number;
  SixthRegisterAddr?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCFD8385RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCFD8385ExtendPropertyEncoded;
  GreenProperty?: ChipCFD8385ExtendPropertyEncoded;
  BlueProperty?: ChipCFD8385ExtendPropertyEncoded;
  VRedProperty?: ChipCFD8385ExtendPropertyEncoded;
  IsOpenLowGrayOptimize?: boolean;
  GclkToDclkNum?: number;
  IsOverflowValue?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  DataBit?: number;
  TrueGrayDepth?: number;
  CFDSpecialShift?: number;
  IsUseNewModule?: boolean;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
  GrayClkSelect?: number;
  DataByteSys?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  FifthDataLen?: number;
  FifthStartIndex?: number;
  FifthRegisterAddr?: number;
  SixthDataLen?: number;
  SixthStartIndex?: number;
  SixthRegisterAddr?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCFD8385RGBVExtendProperty extends ChipCFD8385RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD8385RGBVExtendProperty';
}
export interface ChipCFD8385RGBVExtendPropertyEncoded extends ChipCFD8385RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD8385RGBVExtendProperty';
}
