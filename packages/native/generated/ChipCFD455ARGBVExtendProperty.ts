import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipCFD455AExtendProperty } from './ChipCFD455AExtendProperty'; // import
export const ChipCFD455ARGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD455AExtendProperty, // #3547
      GreenProperty: ChipCFD455AExtendProperty, // #3549
      BlueProperty: ChipCFD455AExtendProperty, // #3551
      VRedProperty: ChipCFD455AExtendProperty, // #3553
      EnGCLKMutiRate: common.Bool, // #3578
      GclkDoubleLine: common.Bool, // #3592
      SubField: common.UInt8, // #3606
      GrayDepth: common.UInt8, // #3627
      IsAdvancedMode: common.Bool, // #3651
      IsUseNewModule: common.Bool, // #3663
      FirstDataLen: common.Int32, // #3665
      FirstStartIndex: common.Int32, // #3667
      FirstRegisterAddr: common.Int32, // #3669
      SecondDataLen: common.Int32, // #3671
      SecondStartIndex: common.Int32, // #3673
      SecondRegisterAddr: common.Int32, // #3675
      ThirdDataLen: common.Int32, // #3677
      ThirdDataStartIndex: common.Int32, // #3679
      ThirdRegisterAddr: common.Int32, // #3681
      FourthDataLen: common.Int32, // #3683
      FourthStartIndex: common.Int32, // #3685
      FourthRegisterAddr: common.Int32, // #3687
    }),
  ],
  'ChipCFD455ARGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD455ARGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD455A.decompiled.cs:3540
 */
export const ChipCFD455ARGBVExtendProperty = t.intersection(
  [
    ChipCFD455ARGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD455ARGBVExtendProperty') }),
  ],
  'ChipCFD455ARGBVExtendProperty',
);
export interface ChipCFD455ARGBVExtendProperty extends t.TypeOf<
  typeof ChipCFD455ARGBVExtendProperty
> {
  RedProperty?: ChipCFD455AExtendProperty;
  GreenProperty?: ChipCFD455AExtendProperty;
  BlueProperty?: ChipCFD455AExtendProperty;
  VRedProperty?: ChipCFD455AExtendProperty;
}
