import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipRT5924ExtendPropertyBase: t.Type<
  ChipRT5924ExtendPropertyBase,
  ChipRT5924ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RLowAshRange: common.UInt8_4, // #63508
      GLowAshRange: common.UInt8_4, // #63520
      BLowAshRange: common.UInt8_4, // #63532
      VRLowAshRange: common.UInt8_4, // #63544
      RPrechargeFun: common.Bool_true, // #63556
      GPrechargeFun: common.Bool_true, // #63568
      BPrechargeFun: common.Bool_true, // #63580
      VRPrechargeFun: common.Bool_true,
    }),
    t.partial({}),
  ],
  'ChipRT5924ExtendPropertyBase',
);
/**
 * Codec for {@link ChipRT5924ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:63491
 */
export const ChipRT5924ExtendProperty: t.Type<
  ChipRT5924ExtendProperty,
  ChipRT5924ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipRT5924ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipRT5924ExtendProperty') }),
  ],
  'ChipRT5924ExtendProperty',
);
export interface ChipRT5924ExtendPropertyBase extends ChipBaseExtendPropey {
  RLowAshRange: number;
  GLowAshRange: number;
  BLowAshRange: number;
  VRLowAshRange: number;
  RPrechargeFun: boolean;
  GPrechargeFun: boolean;
  BPrechargeFun: boolean;
  VRPrechargeFun: boolean;
}
export type ChipRT5924ExtendPropertyBaseEncoded = ChipRT5924ExtendPropertyBase;
export interface ChipRT5924ExtendProperty extends ChipRT5924ExtendPropertyBase {
  '@_xsi:type'?: 'ChipRT5924ExtendProperty';
}
export type ChipRT5924ExtendPropertyEncoded = ChipRT5924ExtendProperty;
