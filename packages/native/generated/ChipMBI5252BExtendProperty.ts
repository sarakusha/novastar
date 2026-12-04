import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipMBI5252BExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_14, // #1145
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      DarkBlockCompensationOne: common.UInt8, // #1149
      DarkBlockCompensationTwo: common.UInt8, // #1161
      DarkBlockCompensationThree: common.UInt8, // #1173
      FirstSweepElimination: common.UInt8, // #1185
      UnderEliminateGhost: common.UInt8, // #1197
      GrayHorizontalStripesEliminateEn: common.Bool, // #1209
      LowAshColorCastCompensation: common.UInt8, // #1221
      AdvancedRLowAshColorCastCompensation1: common.UInt8, // #1233
      AdvancedRLowAshColorCastCompensation2: common.UInt8, // #1245
      AdvancedRLowAshColorCastCompensation3: common.UInt8, // #1257
      GradientCompensation: common.UInt8, // #1269
      GradientCompensation1: common.UInt8, // #1281
      DislodgeBadPointsGrade: common.UInt8, // #1293
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipMBI5252BExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5252BExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5252B.decompiled.cs:1142
 */
export const ChipMBI5252BExtendProperty = t.intersection(
  [
    ChipMBI5252BExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5252BExtendProperty') }),
  ],
  'ChipMBI5252BExtendProperty',
);
export interface ChipMBI5252BExtendProperty extends t.TypeOf<typeof ChipMBI5252BExtendProperty> {}
