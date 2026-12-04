import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipMTS01ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_7, // #2837
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      OpenTestLevel: common.UInt8, // #2841
      ShortTestLevel: common.UInt8, // #2853
      CurrentGain: common.UInt8, // #2865
      ImprovementPlanEn: common.Bool, // #2877
      FrontToBackEn: common.Bool, // #2893
      DischargeLevel: common.UInt8, // #2909
      PrechargeLevel: common.UInt8, // #2921
      FirstSweepEliminationEn: common.UInt8, // #2933
      FirstSweepEliminationPclk: common.UInt8, // #2950
      LowGrayTimePclk: common.UInt8, // #2962
      LowGrayTimePclkList: common.UInt8, // #2974
      GainElimination: common.UInt8,
    }),
  ],
  'ChipMTS01ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMTS01ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMTS01.decompiled.cs:2834
 */
export const ChipMTS01ExtendProperty = t.intersection(
  [ChipMTS01ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('ChipMTS01ExtendProperty') })],
  'ChipMTS01ExtendProperty',
);
export interface ChipMTS01ExtendProperty extends t.TypeOf<typeof ChipMTS01ExtendProperty> {}
