import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCFD455CExtendProperty,
  ChipCFD455CExtendPropertyEncoded,
} from './ChipCFD455CExtendProperty'; // import
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD455CRGBVExtendPropertyBase: t.Type<
  ChipCFD455CRGBVExtendPropertyBase,
  ChipCFD455CRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD455CExtendProperty, // #4213
      GreenProperty: ChipCFD455CExtendProperty, // #4215
      BlueProperty: ChipCFD455CExtendProperty, // #4217
      VRedProperty: ChipCFD455CExtendProperty, // #4219
      ChipMemberIndex: common.Int32, // #4229
      CurrentDecode: DecodeType, // #4231
      SoftReset: common.Bool, // #4233
      LineBlankingBeginTime: common.UInt8, // #4245
      IsOpenLowGrayOptimize: common.Bool, // #4257
      IsUseNewModule: common.Bool, // #4286
      DoubleFreq: common.Bool, // #4288
      MixFreq: common.Bool, // #4302
      SubField: common.UInt8, // #4316
      GrayDepth: common.UInt8, // #4346
      IsAdvancedMode: common.Bool, // #4360
      FirstDataLen: common.Int32, // #4372
      FirstStartIndex: common.Int32, // #4374
      FirstRegisterAddr: common.Int32, // #4376
      SecondDataLen: common.Int32, // #4378
      SecondStartIndex: common.Int32, // #4380
      SecondRegisterAddr: common.Int32, // #4382
      ThirdDataLen: common.Int32, // #4384
      ThirdDataStartIndex: common.Int32, // #4386
      ThirdRegisterAddr: common.Int32, // #4388
      FourthDataLen: common.Int32, // #4390
      FourthStartIndex: common.Int32, // #4392
      FourthRegisterAddr: common.Int32, // #4394
      FifthDataLen: common.Int32, // #4396
      FifthStartIndex: common.Int32, // #4398
      FifthRegisterAddr: common.Int32, // #4400
    }),
  ],
  'ChipCFD455CRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD455CRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD455C.decompiled.cs:4208
 */
export const ChipCFD455CRGBVExtendProperty: t.Type<
  ChipCFD455CRGBVExtendProperty,
  ChipCFD455CRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD455CRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD455CRGBVExtendProperty') }),
  ],
  'ChipCFD455CRGBVExtendProperty',
);
export interface ChipCFD455CRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCFD455CExtendProperty;
  GreenProperty?: ChipCFD455CExtendProperty;
  BlueProperty?: ChipCFD455CExtendProperty;
  VRedProperty?: ChipCFD455CExtendProperty;
  ChipMemberIndex?: number;
  CurrentDecode?: DecodeTypeEnum;
  SoftReset?: boolean;
  LineBlankingBeginTime?: number;
  IsOpenLowGrayOptimize?: boolean;
  IsUseNewModule?: boolean;
  DoubleFreq?: boolean;
  MixFreq?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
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
export interface ChipCFD455CRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCFD455CExtendPropertyEncoded;
  GreenProperty?: ChipCFD455CExtendPropertyEncoded;
  BlueProperty?: ChipCFD455CExtendPropertyEncoded;
  VRedProperty?: ChipCFD455CExtendPropertyEncoded;
  ChipMemberIndex?: number;
  CurrentDecode?: keyof typeof DecodeTypeEnum;
  SoftReset?: boolean;
  LineBlankingBeginTime?: number;
  IsOpenLowGrayOptimize?: boolean;
  IsUseNewModule?: boolean;
  DoubleFreq?: boolean;
  MixFreq?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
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
export interface ChipCFD455CRGBVExtendProperty extends ChipCFD455CRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD455CRGBVExtendProperty';
}
export interface ChipCFD455CRGBVExtendPropertyEncoded extends ChipCFD455CRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD455CRGBVExtendProperty';
}
