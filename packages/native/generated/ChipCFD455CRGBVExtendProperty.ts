import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipCFD455CExtendProperty } from './ChipCFD455CExtendProperty'; // import
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
export const ChipCFD455CRGBVExtendPropertyBase = t.intersection(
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
export const ChipCFD455CRGBVExtendProperty = t.intersection(
  [
    ChipCFD455CRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD455CRGBVExtendProperty') }),
  ],
  'ChipCFD455CRGBVExtendProperty',
);
export interface ChipCFD455CRGBVExtendProperty extends t.TypeOf<
  typeof ChipCFD455CRGBVExtendProperty
> {
  RedProperty?: ChipCFD455CExtendProperty;
  GreenProperty?: ChipCFD455CExtendProperty;
  BlueProperty?: ChipCFD455CExtendProperty;
  VRedProperty?: ChipCFD455CExtendProperty;
  CurrentDecode?: DecodeTypeEnum;
}
