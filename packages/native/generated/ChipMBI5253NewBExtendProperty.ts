import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipMBI5253NewBExtendPropertyBase = t.intersection(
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
export const ChipMBI5253NewBExtendProperty = t.intersection(
  [
    ChipMBI5253NewBExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5253NewBExtendProperty') }),
  ],
  'ChipMBI5253NewBExtendProperty',
);
export interface ChipMBI5253NewBExtendProperty extends t.TypeOf<
  typeof ChipMBI5253NewBExtendProperty
> {}
