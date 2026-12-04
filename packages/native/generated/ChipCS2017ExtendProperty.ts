import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCS2017ExtendPropertyBase: t.Type<
  ChipCS2017ExtendPropertyBase,
  ChipCS2017ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      FirstRegistor: common.UInt16_7936,
    }),
    t.partial({
      LineEliminationEnable: common.Bool, // #49
      ShadowEliminationLevel: common.UInt8, // #62
      ResponseSpeed: common.UInt8, // #75
      WorkMode: common.UInt8, // #88
      SetCurrentPosition: common.UInt8, // #100
      InflectionCurrent: common.UInt8, // #113
      DMAWriteMode: common.UInt8, // #126
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipCS2017ExtendPropertyBase',
);
/**
 * Codec for {@link ChipCS2017ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCS2017.decompiled.cs:46
 */
export const ChipCS2017ExtendProperty: t.Type<
  ChipCS2017ExtendProperty,
  ChipCS2017ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCS2017ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCS2017ExtendProperty') }),
  ],
  'ChipCS2017ExtendProperty',
);
export interface ChipCS2017ExtendPropertyBase extends ChipBaseExtendPropey {
  FirstRegistor: number;
  LineEliminationEnable?: boolean;
  ShadowEliminationLevel?: number;
  ResponseSpeed?: number;
  WorkMode?: number;
  SetCurrentPosition?: number;
  InflectionCurrent?: number;
  DMAWriteMode?: number;
  CurrentGain?: number;
}
export interface ChipCS2017ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  FirstRegistor: number;
  LineEliminationEnable?: boolean;
  ShadowEliminationLevel?: number;
  ResponseSpeed?: number;
  WorkMode?: number;
  SetCurrentPosition?: number;
  InflectionCurrent?: number;
  DMAWriteMode?: number;
  CurrentGain?: number;
}
export interface ChipCS2017ExtendProperty extends ChipCS2017ExtendPropertyBase {
  '@_xsi:type'?: 'ChipCS2017ExtendProperty';
}
export interface ChipCS2017ExtendPropertyEncoded extends ChipCS2017ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCS2017ExtendProperty';
}
