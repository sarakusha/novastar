import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5754ExtendPropertyBase: t.Type<
  ChipMBI5754ExtendPropertyBase,
  ChipMBI5754ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_16, // #45
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      DarkBlockCompensationOne: common.UInt8, // #53
      DarkBlockCompensationTwo: common.UInt8, // #65
      DarkBlockCompensationThree: common.UInt8, // #77
      FirstSweepElimination: common.UInt8, // #89
      UnderEliminateGhost: common.UInt8, // #101
      GrayHorizontalStripesEliminateEn: common.Bool, // #113
      LowAshColorCastCompensation: common.UInt8, // #125
      AdvancedRLowAshColorCastCompensation1: common.UInt8, // #137
      AdvancedRLowAshColorCastCompensation2: common.UInt8, // #149
      AdvancedRLowAshColorCastCompensation3: common.UInt8, // #161
      GradientCompensation: common.UInt8, // #173
      GradientCompensation1: common.UInt8, // #185
      DislodgeBadPointsGrade: common.UInt8, // #197
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipMBI5754ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5754ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5754.decompiled.cs:44
 */
export const ChipMBI5754ExtendProperty: t.Type<
  ChipMBI5754ExtendProperty,
  ChipMBI5754ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5754ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5754ExtendProperty') }),
  ],
  'ChipMBI5754ExtendProperty',
);
export interface ChipMBI5754ExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  DarkBlockCompensationOne?: number;
  DarkBlockCompensationTwo?: number;
  DarkBlockCompensationThree?: number;
  FirstSweepElimination?: number;
  UnderEliminateGhost?: number;
  GrayHorizontalStripesEliminateEn?: boolean;
  LowAshColorCastCompensation?: number;
  AdvancedRLowAshColorCastCompensation1?: number;
  AdvancedRLowAshColorCastCompensation2?: number;
  AdvancedRLowAshColorCastCompensation3?: number;
  GradientCompensation?: number;
  GradientCompensation1?: number;
  DislodgeBadPointsGrade?: number;
  CurrentGain?: number;
}
export interface ChipMBI5754ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RegisterArray: number[];
  DarkBlockCompensationOne?: number;
  DarkBlockCompensationTwo?: number;
  DarkBlockCompensationThree?: number;
  FirstSweepElimination?: number;
  UnderEliminateGhost?: number;
  GrayHorizontalStripesEliminateEn?: boolean;
  LowAshColorCastCompensation?: number;
  AdvancedRLowAshColorCastCompensation1?: number;
  AdvancedRLowAshColorCastCompensation2?: number;
  AdvancedRLowAshColorCastCompensation3?: number;
  GradientCompensation?: number;
  GradientCompensation1?: number;
  DislodgeBadPointsGrade?: number;
  CurrentGain?: number;
}
export interface ChipMBI5754ExtendProperty extends ChipMBI5754ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5754ExtendProperty';
}
export interface ChipMBI5754ExtendPropertyEncoded extends ChipMBI5754ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5754ExtendProperty';
}
