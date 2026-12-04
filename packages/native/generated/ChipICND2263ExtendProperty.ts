import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2263ExtendPropertyBase: t.Type<
  ChipICND2263ExtendPropertyBase,
  ChipICND2263ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_16, // #51
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'), // #53
      RegisterArray1: common.XMLArray(common.UInt16, 'ushort'), // #55
      RegisterArray2: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      LowGrayCompensateGrade: common.UInt8, // #59
      ShadowEliminationLevel: common.UInt8, // #71
      TheFirstLineSlantsDarkCompensation: common.UInt8, // #83
      CrossCouplingToAdjust: common.UInt8, // #95
      EnableCouplingToAdjustEn: common.Bool, // #116
      EnableCouplingToAdjust: common.UInt8, // #128
      SlowOpen: common.Bool, // #140
      KneeVoltage: common.UInt8, // #152
      Gain: common.Int32, // #164
      Badpoint: common.Bool,
    }),
  ],
  'ChipICND2263ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2263ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2263.decompiled.cs:50
 */
export const ChipICND2263ExtendProperty: t.Type<
  ChipICND2263ExtendProperty,
  ChipICND2263ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2263ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2263ExtendProperty') }),
  ],
  'ChipICND2263ExtendProperty',
);
export interface ChipICND2263ExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  RegisterArray1: number[];
  RegisterArray2: number[];
  LowGrayCompensateGrade?: number;
  ShadowEliminationLevel?: number;
  TheFirstLineSlantsDarkCompensation?: number;
  CrossCouplingToAdjust?: number;
  EnableCouplingToAdjustEn?: boolean;
  EnableCouplingToAdjust?: number;
  SlowOpen?: boolean;
  KneeVoltage?: number;
  Gain?: number;
  Badpoint?: boolean;
}
export interface ChipICND2263ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RegisterArray: number[];
  RegisterArray1: number[];
  RegisterArray2: number[];
  LowGrayCompensateGrade?: number;
  ShadowEliminationLevel?: number;
  TheFirstLineSlantsDarkCompensation?: number;
  CrossCouplingToAdjust?: number;
  EnableCouplingToAdjustEn?: boolean;
  EnableCouplingToAdjust?: number;
  SlowOpen?: boolean;
  KneeVoltage?: number;
  Gain?: number;
  Badpoint?: boolean;
}
export interface ChipICND2263ExtendProperty extends ChipICND2263ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2263ExtendProperty';
}
export interface ChipICND2263ExtendPropertyEncoded extends ChipICND2263ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2263ExtendProperty';
}
