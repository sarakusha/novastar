import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICN2260miniExtendProperty,
  ChipICN2260miniExtendPropertyEncoded,
} from './ChipICN2260miniExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICN2260miniRGBVExtendPropertyBase: t.Type<
  ChipICN2260miniRGBVExtendPropertyBase,
  ChipICN2260miniRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_238, // #4312
      PhaseTwo: common.Int32_3, // #4316
      DclkUnitCycle: common.Int32_2,
    }),
    t.partial({
      ScanPropertyRegister: ChipICN2260miniExtendProperty, // #4308
      IsUseNewModule: common.Bool, // #4310
      PhaseOne: common.Int32, // #4314
      ShiftNum: common.Int32, // #4318
      IsOpenICCorrect: common.Bool, // #4320
      ChipLibVersion: common.UInt8, // #4322
      P: common.UInt8, // #4324
      M: common.UInt8, // #4336
      N: common.UInt8, // #4348
      SubFieldss: common.UInt8, // #4360
      SubFields: common.UInt8, // #4362
      GclkNumberEn: common.Bool, // #4403
      Exp_timeR: common.UInt8, // #4415
      Exp_timeG: common.UInt8, // #4427
      Exp_timeB: common.UInt8, // #4439
      SubFieldsAuto: common.UInt8, // #4451
      FirstDataLen: common.Int32, // #4463
      FirstStartIndex: common.Int32, // #4465
      FirstRegisterAddr: common.Int32, // #4467
      SpecialDataLen: common.Int32, // #4469
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipICN2260miniRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICN2260miniRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICDD2260mini.decompiled.cs:4299
 */
export const ChipICN2260miniRGBVExtendProperty: t.Type<
  ChipICN2260miniRGBVExtendProperty,
  ChipICN2260miniRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICN2260miniRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICN2260miniRGBVExtendProperty') }),
  ],
  'ChipICN2260miniRGBVExtendProperty',
);
export interface ChipICN2260miniRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  ScanPropertyRegister?: ChipICN2260miniExtendProperty;
  IsUseNewModule?: boolean;
  PhaseOne?: number;
  PhaseTwo: number;
  ShiftNum?: number;
  DclkUnitCycle: number;
  IsOpenICCorrect?: boolean;
  ChipLibVersion?: number;
  P?: number;
  M?: number;
  N?: number;
  SubFieldss?: number;
  SubFields?: number;
  GclkNumberEn?: boolean;
  Exp_timeR?: number;
  Exp_timeG?: number;
  Exp_timeB?: number;
  SubFieldsAuto?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipICN2260miniRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  ScanPropertyRegister?: ChipICN2260miniExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  PhaseOne?: number;
  PhaseTwo: number;
  ShiftNum?: number;
  DclkUnitCycle: number;
  IsOpenICCorrect?: boolean;
  ChipLibVersion?: number;
  P?: number;
  M?: number;
  N?: number;
  SubFieldss?: number;
  SubFields?: number;
  GclkNumberEn?: boolean;
  Exp_timeR?: number;
  Exp_timeG?: number;
  Exp_timeB?: number;
  SubFieldsAuto?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipICN2260miniRGBVExtendProperty extends ChipICN2260miniRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICN2260miniRGBVExtendProperty';
}
export interface ChipICN2260miniRGBVExtendPropertyEncoded extends ChipICN2260miniRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICN2260miniRGBVExtendProperty';
}
