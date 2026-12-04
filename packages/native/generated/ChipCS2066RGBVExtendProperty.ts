import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCS2066ExtendProperty,
  ChipCS2066ExtendPropertyEncoded,
} from './ChipCS2066ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCS2066RGBVExtendPropertyBase: t.Type<
  ChipCS2066RGBVExtendPropertyBase,
  ChipCS2066RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCS2066ExtendProperty, // #6438
      GreenProperty: ChipCS2066ExtendProperty, // #6440
      BlueProperty: ChipCS2066ExtendProperty, // #6442
      VRedProperty: ChipCS2066ExtendProperty, // #6444
      SubField: common.UInt8, // #6469
      GrayDepth: common.UInt8, // #6490
      IsAdvancedMode: common.Bool, // #6514
      IsUseNewModule: common.Bool, // #6526
      PLLFreqDivision: common.UInt8, // #6528
      PLLFreqDoubling: common.UInt8, // #6542
      FirstDataLen: common.Int32, // #6556
      FirstStartIndex: common.Int32, // #6558
      FirstRegisterAddr: common.Int32, // #6560
      SecondDataLen: common.Int32, // #6562
      SecondStartIndex: common.Int32, // #6564
      SecondRegisterAddr: common.Int32, // #6566
      ThirdDataLen: common.Int32, // #6568
      ThirdDataStartIndex: common.Int32, // #6570
      ThirdRegisterAddr: common.Int32, // #6572
      FourthDataLen: common.Int32, // #6574
      FourthStartIndex: common.Int32, // #6576
      FourthRegisterAddr: common.Int32, // #6578
      FifthDataLen: common.Int32, // #6580
      FifthStartIndex: common.Int32, // #6582
      FifthRegisterAddr: common.Int32, // #6584
      SixthDataLen: common.Int32, // #6586
      SixthStartIndex: common.Int32, // #6588
      SixthRegisterAddr: common.Int32, // #6590
      SeventhDataLen: common.Int32, // #6592
      SeventhStartIndex: common.Int32, // #6594
      SeventhRegisterAddr: common.Int32, // #6596
      SpecialDataLen: common.Int32, // #6669
      SpecialRegisterAddr: common.UInt32, // #6671
    }),
  ],
  'ChipCS2066RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCS2066RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCS2066.decompiled.cs:6433
 */
export const ChipCS2066RGBVExtendProperty: t.Type<
  ChipCS2066RGBVExtendProperty,
  ChipCS2066RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCS2066RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCS2066RGBVExtendProperty') }),
  ],
  'ChipCS2066RGBVExtendProperty',
);
export interface ChipCS2066RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCS2066ExtendProperty;
  GreenProperty?: ChipCS2066ExtendProperty;
  BlueProperty?: ChipCS2066ExtendProperty;
  VRedProperty?: ChipCS2066ExtendProperty;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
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
  SeventhDataLen?: number;
  SeventhStartIndex?: number;
  SeventhRegisterAddr?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCS2066RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCS2066ExtendPropertyEncoded;
  GreenProperty?: ChipCS2066ExtendPropertyEncoded;
  BlueProperty?: ChipCS2066ExtendPropertyEncoded;
  VRedProperty?: ChipCS2066ExtendPropertyEncoded;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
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
  SeventhDataLen?: number;
  SeventhStartIndex?: number;
  SeventhRegisterAddr?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCS2066RGBVExtendProperty extends ChipCS2066RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCS2066RGBVExtendProperty';
}
export interface ChipCS2066RGBVExtendPropertyEncoded extends ChipCS2066RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCS2066RGBVExtendProperty';
}
