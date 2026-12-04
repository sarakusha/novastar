import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipMBI5754ExtendPropertyBase: t.Type<
  ChipMBI5754ExtendPropertyBase,
  ChipMBI5754ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_16, // #52
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      DarkBlockCompensationOne: common.UInt8, // #60
      DarkBlockCompensationTwo: common.UInt8, // #72
      DarkBlockCompensationThree: common.UInt8, // #84
      FirstSweepElimination: common.UInt8, // #96
      UnderEliminateGhost: common.UInt8, // #108
      GrayHorizontalStripesEliminateEn: common.Bool, // #120
      LowAshColorCastCompensation: common.UInt8, // #132
      AdvancedRLowAshColorCastCompensation1: common.UInt8, // #144
      AdvancedRLowAshColorCastCompensation2: common.UInt8, // #156
      AdvancedRLowAshColorCastCompensation3: common.UInt8, // #168
      GradientCompensation: common.UInt8, // #180
      GradientCompensation1: common.UInt8, // #192
      DislodgeBadPointsGrade: common.UInt8, // #204
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipMBI5754ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5754ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5754.decompiled.cs:51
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
export type ChipMBI5754ExtendPropertyBaseEncoded = ChipMBI5754ExtendPropertyBase;
export interface ChipMBI5754ExtendProperty extends ChipMBI5754ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5754ExtendProperty';
}
export type ChipMBI5754ExtendPropertyEncoded = ChipMBI5754ExtendProperty;
