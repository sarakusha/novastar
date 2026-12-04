import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipMBI5268ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_16, // #4837
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      G: common.UInt8, // #4841
      DarkBlockCompensationOneEn: common.Bool, // #4854
      DarkBlockCompensationOne: common.UInt8, // #4866
      DarkBlockCompensationTwo: common.UInt8, // #4878
      DarkBlockCompensationThree: common.UInt8, // #4890
      FirstSweepEliminationEn: common.Bool, // #4902
      FirstSweepElimination: common.UInt8, // #4914
      UnderEliminateGhost: common.UInt8, // #4926
      GrayHorizontalStripesEliminateEn: common.Bool, // #4938
      LowAshColorCastCompensation: common.UInt8, // #4950
      AdvancedRLowAshColorCastCompensation1: common.UInt8, // #4962
      AdvancedRLowAshColorCastCompensation2: common.UInt8, // #4974
      AdvancedRLowAshColorCastCompensation3: common.UInt8, // #4986
      GradientCompensationEnable: common.Bool, // #4998
      LowAshUniformityImproved1: common.UInt8, // #5010
      LowAshUniformityImproved2: common.UInt8, // #5023
      DislodgeBadPointsGrade: common.UInt8, // #5035
      CurrentGain: common.UInt8, // #5047
      VrextVoltageEnable: common.Bool,
    }),
  ],
  'ChipMBI5268ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5268ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5268.decompiled.cs:4834
 */
export const ChipMBI5268ExtendProperty = t.intersection(
  [
    ChipMBI5268ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5268ExtendProperty') }),
  ],
  'ChipMBI5268ExtendProperty',
);
export interface ChipMBI5268ExtendProperty extends t.TypeOf<typeof ChipMBI5268ExtendProperty> {}
