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
      RedProperty: ChipCFD455CExtendProperty, // #4157
      GreenProperty: ChipCFD455CExtendProperty, // #4159
      BlueProperty: ChipCFD455CExtendProperty, // #4161
      VRedProperty: ChipCFD455CExtendProperty, // #4163
      ChipMemberIndex: common.Int32, // #4173
      CurrentDecode: DecodeType, // #4175
      SoftReset: common.Bool, // #4177
      LineBlankingBeginTime: common.UInt8, // #4189
      IsUseNewModule: common.Bool, // #4218
      DoubleFreq: common.Bool, // #4220
      MixFreq: common.Bool, // #4234
      SubField: common.UInt8, // #4248
      GrayDepth: common.UInt8, // #4278
      IsAdvancedMode: common.Bool, // #4292
      FirstDataLen: common.Int32, // #4304
      FirstStartIndex: common.Int32, // #4306
      FirstRegisterAddr: common.Int32, // #4308
      SecondDataLen: common.Int32, // #4310
      SecondStartIndex: common.Int32, // #4312
      SecondRegisterAddr: common.Int32, // #4314
      ThirdDataLen: common.Int32, // #4316
      ThirdDataStartIndex: common.Int32, // #4318
      ThirdRegisterAddr: common.Int32, // #4320
      FourthDataLen: common.Int32, // #4322
      FourthStartIndex: common.Int32, // #4324
      FourthRegisterAddr: common.Int32, // #4326
      FifthDataLen: common.Int32, // #4328
      FifthStartIndex: common.Int32, // #4330
      FifthRegisterAddr: common.Int32, // #4332
    }),
  ],
  'ChipCFD455CRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD455CRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD455C.decompiled.cs:4150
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
