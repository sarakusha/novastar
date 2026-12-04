import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipMBI5269ExtendPropertyBase: t.Type<
  ChipMBI5269ExtendPropertyBase,
  ChipMBI5269ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_21, // #4005
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      DarkBlockCompensationOneEn: common.Bool, // #4009
      DarkBlockCompensationOne: common.UInt8, // #4021
      DarkBlockCompensationTwo: common.UInt8, // #4033
      DarkBlockCompensationThree: common.UInt8, // #4045
      FirstSweepEliminationEn: common.Bool, // #4057
      FirstSweepElimination: common.UInt8, // #4069
      UnderEliminateGhost: common.UInt8, // #4081
      GrayHorizontalStripesEliminateEn: common.Bool, // #4093
      LowAshColorCastCompensationMode: common.UInt8, // #4105
      LowAshColorCastCompensation: common.UInt8, // #4117
      AdvancedRLowAshColorCastCompensation1: common.UInt8, // #4129
      AdvancedRLowAshColorCastCompensation3: common.UInt8, // #4141
      LowAshUniformityImproved1: common.UInt8, // #4153
      LowAshUniformityImproved2: common.UInt8, // #4166
      DislodgeBadPointsGrade: common.UInt8, // #4178
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipMBI5269ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5269ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5269.decompiled.cs:4004
 */
export const ChipMBI5269ExtendProperty: t.Type<
  ChipMBI5269ExtendProperty,
  ChipMBI5269ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5269ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5269ExtendProperty') }),
  ],
  'ChipMBI5269ExtendProperty',
);
export interface ChipMBI5269ExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  DarkBlockCompensationOneEn?: boolean;
  DarkBlockCompensationOne?: number;
  DarkBlockCompensationTwo?: number;
  DarkBlockCompensationThree?: number;
  FirstSweepEliminationEn?: boolean;
  FirstSweepElimination?: number;
  UnderEliminateGhost?: number;
  GrayHorizontalStripesEliminateEn?: boolean;
  LowAshColorCastCompensationMode?: number;
  LowAshColorCastCompensation?: number;
  AdvancedRLowAshColorCastCompensation1?: number;
  AdvancedRLowAshColorCastCompensation3?: number;
  LowAshUniformityImproved1?: number;
  LowAshUniformityImproved2?: number;
  DislodgeBadPointsGrade?: number;
  CurrentGain?: number;
}
export type ChipMBI5269ExtendPropertyBaseEncoded = ChipMBI5269ExtendPropertyBase;
export interface ChipMBI5269ExtendProperty extends ChipMBI5269ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5269ExtendProperty';
}
export type ChipMBI5269ExtendPropertyEncoded = ChipMBI5269ExtendProperty;
