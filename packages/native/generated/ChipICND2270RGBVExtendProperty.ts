import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipICND2270ExtendProperty } from './ChipICND2270ExtendProperty'; // import
export const ChipICND2270RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_256,
    }),
    t.partial({
      ScanPropertyRegister: ChipICND2270ExtendProperty, // #4399
      IsUseNewModule: common.Bool, // #4401
      ChipLibVersion: common.UInt8, // #4403
      P: common.UInt8, // #4405
      M: common.UInt8, // #4417
      N: common.UInt8, // #4429
      SubFieldss: common.UInt8, // #4441
      SubField: common.UInt8, // #4443
      SubFields: common.UInt8, // #4445
      GclkNumberEn: common.Bool, // #4490
      Exp_timeR: common.UInt8, // #4502
      Exp_timeG: common.UInt8, // #4514
      Exp_timeB: common.UInt8, // #4526
      A: common.UInt8, // #4538
      OpenHighRef: common.UInt8, // #4550
      SubFieldsAuto: common.UInt8, // #4562
      IsOpenICCorrect: common.Bool, // #4574
      FirstDataLen: common.Int32, // #4576
      FirstStartIndex: common.Int32, // #4578
      FirstRegisterAddr: common.Int32, // #4580
      SpecialDataLen: common.Int32, // #4582
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipICND2270RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2270RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICN2270.decompiled.cs:4388
 */
export const ChipICND2270RGBVExtendProperty = t.intersection(
  [
    ChipICND2270RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2270RGBVExtendProperty') }),
  ],
  'ChipICND2270RGBVExtendProperty',
);
export interface ChipICND2270RGBVExtendProperty extends t.TypeOf<
  typeof ChipICND2270RGBVExtendProperty
> {
  ScanPropertyRegister?: ChipICND2270ExtendProperty;
}
