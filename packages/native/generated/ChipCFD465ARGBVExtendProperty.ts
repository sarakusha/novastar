import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipCFD465AExtendProperty } from './ChipCFD465AExtendProperty'; // import
export const ChipCFD465ARGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD465AExtendProperty, // #688
      GreenProperty: ChipCFD465AExtendProperty, // #690
      BlueProperty: ChipCFD465AExtendProperty, // #692
      VRedProperty: ChipCFD465AExtendProperty, // #694
      LineBlankingBeginTime: common.UInt8, // #702
      SoftReset: common.Bool, // #714
      IsAdvancedMode: common.Bool, // #733
      SubField: common.UInt8, // #745
      GrayDepth: common.UInt8, // #766
      EnGCLKMutiRate: common.Bool, // #780
      GclkDoubleLine: common.Bool, // #794
      SRAMSetting: common.UInt8, // #812
      LowAshPaySetting: common.UInt8, // #826
      IsUseNewModule: common.Bool, // #840
      LowAshImport: common.UInt8, // #842
      FirstDataLen: common.Int32, // #927
      FirstStartIndex: common.Int32, // #929
      FirstRegisterAddr: common.Int32, // #931
      SecondDataLen: common.Int32, // #933
      SecondStartIndex: common.Int32, // #935
      SecondRegisterAddr: common.Int32, // #937
      ThirdDataLen: common.Int32, // #939
      ThirdDataStartIndex: common.Int32, // #941
      ThirdRegisterAddr: common.Int32, // #943
      FourthDataLen: common.Int32, // #945
      FourthStartIndex: common.Int32, // #947
      FourthRegisterAddr: common.Int32, // #949
      FifthDataLen: common.Int32, // #951
      FifthStartIndex: common.Int32, // #953
      FifthRegisterAddr: common.Int32, // #955
    }),
  ],
  'ChipCFD465ARGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD465ARGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD456A.decompiled.cs:681
 */
export const ChipCFD465ARGBVExtendProperty = t.intersection(
  [
    ChipCFD465ARGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD465ARGBVExtendProperty') }),
  ],
  'ChipCFD465ARGBVExtendProperty',
);
export interface ChipCFD465ARGBVExtendProperty extends t.TypeOf<
  typeof ChipCFD465ARGBVExtendProperty
> {
  RedProperty?: ChipCFD465AExtendProperty;
  GreenProperty?: ChipCFD465AExtendProperty;
  BlueProperty?: ChipCFD465AExtendProperty;
  VRedProperty?: ChipCFD465AExtendProperty;
}
