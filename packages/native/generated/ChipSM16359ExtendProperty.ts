import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16359ExtendPropertyBase: t.Type<
  ChipSM16359ExtendPropertyBase,
  ChipSM16359ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsShadowsEnable: common.Bool_true, // #68572
      RegValueConfigFirst: common.UInt16_65337, // #68624
      BlankingMode: common.UInt8_2, // #68637
      RegValueConfigSecond: common.UInt16_11, // #68689
      RegValueConfigThird: common.UInt16_3072,
    }),
    t.partial({
      LowAshCompensationTwo: common.UInt8, // #68585
      LowAshCompensationOne: common.UInt8, // #68598
      IsOpenTest: common.Bool, // #68611
      OpenTestVoltageGrade: common.UInt8, // #68650
      IsEnergySaving: common.Bool, // #68663
      ShadowVoltageOne: common.UInt8, // #68676
      ShadowVoltageTwo: common.UInt8, // #68702
      RegValueConfigForth: common.UInt16, // #68715
      IsAdvancedMode: common.Bool, // #68728
      PWMModle: common.UInt8,
    }),
  ],
  'ChipSM16359ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16359ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:68528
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
export interface ChipSM16359ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipSM16359ExtendProperty extends ChipSM16359ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16359ExtendProperty';
}
export interface ChipSM16359ExtendPropertyEncoded extends ChipSM16359ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16359ExtendProperty';
}
