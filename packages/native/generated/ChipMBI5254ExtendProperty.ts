import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5254ExtendPropertyBase: t.Type<
  ChipMBI5254ExtendPropertyBase,
  ChipMBI5254ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_14, // #1083
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      DarkBlockCompensationOne: common.UInt8, // #1091
      DarkBlockCompensationTwo: common.UInt8, // #1103
      DarkBlockCompensationThree: common.UInt8, // #1115
      FirstSweepElimination: common.UInt8, // #1127
      UnderEliminateGhost: common.UInt8, // #1139
      GrayHorizontalStripesEliminateEn: common.Bool, // #1151
      LowAshColorCastCompensation: common.UInt8, // #1163
      AdvancedRLowAshColorCastCompensation1: common.UInt8, // #1175
      AdvancedRLowAshColorCastCompensation2: common.UInt8, // #1187
      AdvancedRLowAshColorCastCompensation3: common.UInt8, // #1199
      GradientCompensation: common.UInt8, // #1211
      GradientCompensation1: common.UInt8, // #1223
      DislodgeBadPointsGrade: common.UInt8, // #1235
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipMBI5254ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5254ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5254.decompiled.cs:1082
 */
export const ChipMBI5254ExtendProperty: t.Type<
  ChipMBI5254ExtendProperty,
  ChipMBI5254ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5254ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5254ExtendProperty') }),
  ],
  'ChipMBI5254ExtendProperty',
);
export interface ChipMBI5254ExtendPropertyBase extends ChipBaseExtendPropey {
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
export interface ChipMBI5254ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipMBI5254ExtendProperty extends ChipMBI5254ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5254ExtendProperty';
}
export interface ChipMBI5254ExtendPropertyEncoded extends ChipMBI5254ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5254ExtendProperty';
}
