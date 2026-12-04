import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipRT5924ExtendPropertyBase: t.Type<
  ChipRT5924ExtendPropertyBase,
  ChipRT5924ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RLowAshRange: common.UInt8_4, // #65899
      GLowAshRange: common.UInt8_4, // #65911
      BLowAshRange: common.UInt8_4, // #65923
      VRLowAshRange: common.UInt8_4, // #65935
      RPrechargeFun: common.Bool_true, // #65947
      GPrechargeFun: common.Bool_true, // #65959
      BPrechargeFun: common.Bool_true, // #65971
      VRPrechargeFun: common.Bool_true,
    }),
    t.partial({}),
  ],
  'ChipRT5924ExtendPropertyBase',
);
/**
 * Codec for {@link ChipRT5924ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:65882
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
export interface ChipRT5924ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RLowAshRange: number;
  GLowAshRange: number;
  BLowAshRange: number;
  VRLowAshRange: number;
  RPrechargeFun: boolean;
  GPrechargeFun: boolean;
  BPrechargeFun: boolean;
  VRPrechargeFun: boolean;
}
export interface ChipRT5924ExtendProperty extends ChipRT5924ExtendPropertyBase {
  '@_xsi:type'?: 'ChipRT5924ExtendProperty';
}
export interface ChipRT5924ExtendPropertyEncoded extends ChipRT5924ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipRT5924ExtendProperty';
}
