import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5269ExtendPropertyBase: t.Type<
  ChipMBI5269ExtendPropertyBase,
  ChipMBI5269ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_21, // #4028
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      DarkBlockCompensationOneEn: common.Bool, // #4032
      DarkBlockCompensationOne: common.UInt8, // #4044
      DarkBlockCompensationTwo: common.UInt8, // #4056
      DarkBlockCompensationThree: common.UInt8, // #4068
      FirstSweepEliminationEn: common.Bool, // #4080
      FirstSweepElimination: common.UInt8, // #4092
      UnderEliminateGhost: common.UInt8, // #4104
      GrayHorizontalStripesEliminateEn: common.Bool, // #4116
      LowAshColorCastCompensationMode: common.UInt8, // #4128
      LowAshColorCastCompensation: common.UInt8, // #4140
      AdvancedRLowAshColorCastCompensation1: common.UInt8, // #4152
      AdvancedRLowAshColorCastCompensation3: common.UInt8, // #4164
      LowAshUniformityImproved1: common.UInt8, // #4176
      LowAshUniformityImproved2: common.UInt8, // #4189
      DislodgeBadPointsGrade: common.UInt8, // #4201
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipMBI5269ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5269ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5269.decompiled.cs:4027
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
export interface ChipMBI5269ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipMBI5269ExtendProperty extends ChipMBI5269ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5269ExtendProperty';
}
export interface ChipMBI5269ExtendPropertyEncoded extends ChipMBI5269ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5269ExtendProperty';
}
