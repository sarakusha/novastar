import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMTS01ExtendPropertyBase: t.Type<
  ChipMTS01ExtendPropertyBase,
  ChipMTS01ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_7, // #2837
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      OpenTestLevel: common.UInt8, // #2841
      ShortTestLevel: common.UInt8, // #2853
      CurrentGain: common.UInt8, // #2865
      ImprovementPlanEn: common.Bool, // #2877
      FrontToBackEn: common.Bool, // #2893
      DischargeLevel: common.UInt8, // #2909
      PrechargeLevel: common.UInt8, // #2921
      FirstSweepEliminationEn: common.UInt8, // #2933
      FirstSweepEliminationPclk: common.UInt8, // #2950
      LowGrayTimePclk: common.UInt8, // #2962
      LowGrayTimePclkList: common.UInt8, // #2974
      GainElimination: common.UInt8,
    }),
  ],
  'ChipMTS01ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMTS01ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMTS01.decompiled.cs:2836
 */
export const ChipMTS01ExtendProperty: t.Type<
  ChipMTS01ExtendProperty,
  ChipMTS01ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [ChipMTS01ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('ChipMTS01ExtendProperty') })],
  'ChipMTS01ExtendProperty',
);
export interface ChipMTS01ExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  OpenTestLevel?: number;
  ShortTestLevel?: number;
  CurrentGain?: number;
  ImprovementPlanEn?: boolean;
  FrontToBackEn?: boolean;
  DischargeLevel?: number;
  PrechargeLevel?: number;
  FirstSweepEliminationEn?: number;
  FirstSweepEliminationPclk?: number;
  LowGrayTimePclk?: number;
  LowGrayTimePclkList?: number;
  GainElimination?: number;
}
export interface ChipMTS01ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RegisterArray: number[];
  OpenTestLevel?: number;
  ShortTestLevel?: number;
  CurrentGain?: number;
  ImprovementPlanEn?: boolean;
  FrontToBackEn?: boolean;
  DischargeLevel?: number;
  PrechargeLevel?: number;
  FirstSweepEliminationEn?: number;
  FirstSweepEliminationPclk?: number;
  LowGrayTimePclk?: number;
  LowGrayTimePclkList?: number;
  GainElimination?: number;
}
export interface ChipMTS01ExtendProperty extends ChipMTS01ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMTS01ExtendProperty';
}
export interface ChipMTS01ExtendPropertyEncoded extends ChipMTS01ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMTS01ExtendProperty';
}
