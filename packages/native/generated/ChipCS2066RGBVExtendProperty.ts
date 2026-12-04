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
      RedProperty: ChipCS2066ExtendProperty, // #6423
      GreenProperty: ChipCS2066ExtendProperty, // #6425
      BlueProperty: ChipCS2066ExtendProperty, // #6427
      VRedProperty: ChipCS2066ExtendProperty, // #6429
      SubField: common.UInt8, // #6454
      GrayDepth: common.UInt8, // #6475
      IsAdvancedMode: common.Bool, // #6499
      IsUseNewModule: common.Bool, // #6511
      PLLFreqDivision: common.UInt8, // #6513
      PLLFreqDoubling: common.UInt8, // #6527
      FirstDataLen: common.Int32, // #6541
      FirstStartIndex: common.Int32, // #6543
      FirstRegisterAddr: common.Int32, // #6545
      SecondDataLen: common.Int32, // #6547
      SecondStartIndex: common.Int32, // #6549
      SecondRegisterAddr: common.Int32, // #6551
      ThirdDataLen: common.Int32, // #6553
      ThirdDataStartIndex: common.Int32, // #6555
      ThirdRegisterAddr: common.Int32, // #6557
      FourthDataLen: common.Int32, // #6559
      FourthStartIndex: common.Int32, // #6561
      FourthRegisterAddr: common.Int32, // #6563
      FifthDataLen: common.Int32, // #6565
      FifthStartIndex: common.Int32, // #6567
      FifthRegisterAddr: common.Int32, // #6569
      SixthDataLen: common.Int32, // #6571
      SixthStartIndex: common.Int32, // #6573
      SixthRegisterAddr: common.Int32, // #6575
      SeventhDataLen: common.Int32, // #6577
      SeventhStartIndex: common.Int32, // #6579
      SeventhRegisterAddr: common.Int32, // #6581
      SpecialDataLen: common.Int32, // #6654
      SpecialRegisterAddr: common.UInt32, // #6656
    }),
  ],
  'ChipCS2066RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCS2066RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCS2066.decompiled.cs:6418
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
