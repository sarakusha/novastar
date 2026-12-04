import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipMBI5269ExtendPropertyBase = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5269.decompiled.cs:4002
 */
export const ChipMBI5269ExtendProperty = t.intersection(
  [
    ChipMBI5269ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5269ExtendProperty') }),
  ],
  'ChipMBI5269ExtendProperty',
);
export interface ChipMBI5269ExtendProperty extends t.TypeOf<typeof ChipMBI5269ExtendProperty> {}
