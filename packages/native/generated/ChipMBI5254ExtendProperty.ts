import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipMBI5254ExtendPropertyBase: t.Type<
  ChipMBI5254ExtendPropertyBase,
  ChipMBI5254ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_14, // #1090
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      DarkBlockCompensationOne: common.UInt8, // #1098
      DarkBlockCompensationTwo: common.UInt8, // #1110
      DarkBlockCompensationThree: common.UInt8, // #1122
      FirstSweepElimination: common.UInt8, // #1134
      UnderEliminateGhost: common.UInt8, // #1146
      GrayHorizontalStripesEliminateEn: common.Bool, // #1158
      LowAshColorCastCompensation: common.UInt8, // #1170
      AdvancedRLowAshColorCastCompensation1: common.UInt8, // #1182
      AdvancedRLowAshColorCastCompensation2: common.UInt8, // #1194
      AdvancedRLowAshColorCastCompensation3: common.UInt8, // #1206
      GradientCompensation: common.UInt8, // #1218
      GradientCompensation1: common.UInt8, // #1230
      DislodgeBadPointsGrade: common.UInt8, // #1242
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipMBI5254ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5254ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5254.decompiled.cs:1087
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
export type ChipMBI5254ExtendPropertyBaseEncoded = ChipMBI5254ExtendPropertyBase;
export interface ChipMBI5254ExtendProperty extends ChipMBI5254ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5254ExtendProperty';
}
export type ChipMBI5254ExtendPropertyEncoded = ChipMBI5254ExtendProperty;
