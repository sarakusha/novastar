import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCS2017SExtendPropertyBase: t.Type<
  ChipCS2017SExtendPropertyBase,
  ChipCS2017SExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      FirstRegistor: common.UInt16_7936,
    }),
    t.partial({
      LineEliminationEnable: common.Bool, // #52
      ShadowEliminationLevel: common.UInt8, // #65
      ResponseSpeed: common.UInt8, // #78
      WorkMode: common.UInt8, // #91
      SetCurrentPosition: common.UInt8, // #103
      InflectionCurrent: common.UInt8, // #116
      DMAWriteMode: common.UInt8, // #129
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipCS2017SExtendPropertyBase',
);
/**
 * Codec for {@link ChipCS2017SExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCS2017S.decompiled.cs:49
 */
export const ChipCS2017SExtendProperty: t.Type<
  ChipCS2017SExtendProperty,
  ChipCS2017SExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCS2017SExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCS2017SExtendProperty') }),
  ],
  'ChipCS2017SExtendProperty',
);
export interface ChipCS2017SExtendPropertyBase extends ChipBaseExtendPropey {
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
export interface ChipCS2017SExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipCS2017SExtendProperty extends ChipCS2017SExtendPropertyBase {
  '@_xsi:type'?: 'ChipCS2017SExtendProperty';
}
export interface ChipCS2017SExtendPropertyEncoded extends ChipCS2017SExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCS2017SExtendProperty';
}
