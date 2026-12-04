import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipSM16359ExtendPropertyBase: t.Type<
  ChipSM16359ExtendPropertyBase,
  ChipSM16359ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsShadowsEnable: common.Bool_true, // #66181
      RegValueConfigFirst: common.UInt16_65337, // #66233
      BlankingMode: common.UInt8_2, // #66246
      RegValueConfigSecond: common.UInt16_11, // #66298
      RegValueConfigThird: common.UInt16_3072,
    }),
    t.partial({
      LowAshCompensationTwo: common.UInt8, // #66194
      LowAshCompensationOne: common.UInt8, // #66207
      IsOpenTest: common.Bool, // #66220
      OpenTestVoltageGrade: common.UInt8, // #66259
      IsEnergySaving: common.Bool, // #66272
      ShadowVoltageOne: common.UInt8, // #66285
      ShadowVoltageTwo: common.UInt8, // #66311
      RegValueConfigForth: common.UInt16, // #66324
      IsAdvancedMode: common.Bool, // #66337
      PWMModle: common.UInt8,
    }),
  ],
  'ChipSM16359ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16359ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:66137
 */
export const ChipSM16359ExtendProperty: t.Type<
  ChipSM16359ExtendProperty,
  ChipSM16359ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16359ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16359ExtendProperty') }),
  ],
  'ChipSM16359ExtendProperty',
);
export interface ChipSM16359ExtendPropertyBase extends ChipBaseExtendPropey {
  IsShadowsEnable: boolean;
  LowAshCompensationTwo?: number;
  RegValueConfigFirst: number;
  LowAshCompensationOne?: number;
  IsOpenTest?: boolean;
  OpenTestVoltageGrade?: number;
  BlankingMode: number;
  RegValueConfigSecond: number;
  IsEnergySaving?: boolean;
  ShadowVoltageOne?: number;
  ShadowVoltageTwo?: number;
  RegValueConfigThird: number;
  RegValueConfigForth?: number;
  IsAdvancedMode?: boolean;
  PWMModle?: number;
}
export type ChipSM16359ExtendPropertyBaseEncoded = ChipSM16359ExtendPropertyBase;
export interface ChipSM16359ExtendProperty extends ChipSM16359ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16359ExtendProperty';
}
export type ChipSM16359ExtendPropertyEncoded = ChipSM16359ExtendProperty;
