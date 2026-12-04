import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND2270ExtendProperty,
  ChipICND2270ExtendPropertyEncoded,
} from './ChipICND2270ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2270RGBVExtendPropertyBase: t.Type<
  ChipICND2270RGBVExtendPropertyBase,
  ChipICND2270RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
export const ChipICND2270RGBVExtendProperty: t.Type<
  ChipICND2270RGBVExtendProperty,
  ChipICND2270RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2270RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2270RGBVExtendProperty') }),
  ],
  'ChipICND2270RGBVExtendProperty',
);
export interface ChipICND2270RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  ScanPropertyRegister?: ChipICND2270ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  P?: number;
  M?: number;
  N?: number;
  SubFieldss?: number;
  SubField?: number;
  SubFields?: number;
  GclkNumberEn?: boolean;
  Exp_timeR?: number;
  Exp_timeG?: number;
  Exp_timeB?: number;
  A?: number;
  OpenHighRef?: number;
  SubFieldsAuto?: number;
  IsOpenICCorrect?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipICND2270RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  ScanPropertyRegister?: ChipICND2270ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  P?: number;
  M?: number;
  N?: number;
  SubFieldss?: number;
  SubField?: number;
  SubFields?: number;
  GclkNumberEn?: boolean;
  Exp_timeR?: number;
  Exp_timeG?: number;
  Exp_timeB?: number;
  A?: number;
  OpenHighRef?: number;
  SubFieldsAuto?: number;
  IsOpenICCorrect?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipICND2270RGBVExtendProperty extends ChipICND2270RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2270RGBVExtendProperty';
}
export interface ChipICND2270RGBVExtendPropertyEncoded extends ChipICND2270RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2270RGBVExtendProperty';
}
