import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipMBI5253NewBExtendPropertyBase: t.Type<
  ChipMBI5253NewBExtendPropertyBase,
  ChipMBI5253NewBExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_14, // #1120
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      DarkBlockCompensationOne: common.UInt8, // #1124
      DarkBlockCompensationTwo: common.UInt8, // #1136
      DarkBlockCompensationThree: common.UInt8, // #1148
      FirstSweepElimination: common.UInt8, // #1160
      UnderEliminateGhost: common.UInt8, // #1172
      GrayHorizontalStripesEliminateEn: common.Bool, // #1184
      LowAshColorCastCompensation: common.UInt8, // #1196
      AdvancedRLowAshColorCastCompensation1: common.UInt8, // #1208
      AdvancedRLowAshColorCastCompensation2: common.UInt8, // #1220
      AdvancedRLowAshColorCastCompensation3: common.UInt8, // #1232
      GradientCompensation: common.UInt8, // #1244
      GradientCompensation1: common.UInt8, // #1256
      DislodgeBadPointsGrade: common.UInt8, // #1268
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipMBI5253NewBExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5253NewBExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5253NewB.decompiled.cs:1117
 */
export const ChipMBI5253NewBExtendProperty: t.Type<
  ChipMBI5253NewBExtendProperty,
  ChipMBI5253NewBExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5253NewBExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5253NewBExtendProperty') }),
  ],
  'ChipMBI5253NewBExtendProperty',
);
export interface ChipMBI5253NewBExtendPropertyBase extends ChipBaseExtendPropey {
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
export type ChipMBI5253NewBExtendPropertyBaseEncoded = ChipMBI5253NewBExtendPropertyBase;
export interface ChipMBI5253NewBExtendProperty extends ChipMBI5253NewBExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5253NewBExtendProperty';
}
export type ChipMBI5253NewBExtendPropertyEncoded = ChipMBI5253NewBExtendProperty;
