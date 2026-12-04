import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCFD465AExtendProperty,
  ChipCFD465AExtendPropertyEncoded,
} from './ChipCFD465AExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD465ARGBVExtendPropertyBase: t.Type<
  ChipCFD465ARGBVExtendPropertyBase,
  ChipCFD465ARGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
export const ChipCFD465ARGBVExtendProperty: t.Type<
  ChipCFD465ARGBVExtendProperty,
  ChipCFD465ARGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD465ARGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD465ARGBVExtendProperty') }),
  ],
  'ChipCFD465ARGBVExtendProperty',
);
export interface ChipCFD465ARGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCFD465AExtendProperty;
  GreenProperty?: ChipCFD465AExtendProperty;
  BlueProperty?: ChipCFD465AExtendProperty;
  VRedProperty?: ChipCFD465AExtendProperty;
  LineBlankingBeginTime?: number;
  SoftReset?: boolean;
  IsAdvancedMode?: boolean;
  SubField?: number;
  GrayDepth?: number;
  EnGCLKMutiRate?: boolean;
  GclkDoubleLine?: boolean;
  SRAMSetting?: number;
  LowAshPaySetting?: number;
  IsUseNewModule?: boolean;
  LowAshImport?: number;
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
}
export interface ChipCFD465ARGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCFD465AExtendPropertyEncoded;
  GreenProperty?: ChipCFD465AExtendPropertyEncoded;
  BlueProperty?: ChipCFD465AExtendPropertyEncoded;
  VRedProperty?: ChipCFD465AExtendPropertyEncoded;
  LineBlankingBeginTime?: number;
  SoftReset?: boolean;
  IsAdvancedMode?: boolean;
  SubField?: number;
  GrayDepth?: number;
  EnGCLKMutiRate?: boolean;
  GclkDoubleLine?: boolean;
  SRAMSetting?: number;
  LowAshPaySetting?: number;
  IsUseNewModule?: boolean;
  LowAshImport?: number;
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
}
export interface ChipCFD465ARGBVExtendProperty extends ChipCFD465ARGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD465ARGBVExtendProperty';
}
export interface ChipCFD465ARGBVExtendPropertyEncoded extends ChipCFD465ARGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD465ARGBVExtendProperty';
}
