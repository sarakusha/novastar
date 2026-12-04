import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const Chip5253BExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      FirstSweepElimination: common.UInt8_31, // #47248
      UnderEliminateGhost: common.UInt8_31, // #47261
      UnderEliminateGhostingEnhancedMode: common.Bool_true, // #47274
      LowAshEnhanceUniformity: common.Bool_true, // #47313
      AdvancedRLowAshColorCastCompensation1: common.UInt8_31, // #47339
      AdvancedRLowAshColorCastCompensation3: common.UInt8_31, // #47352
      DislodgeBadPointsGrade: common.UInt8_1, // #47365
      TextGhostElimination: common.UInt8_31, // #47378
      CrossCouplingOptimization: common.UInt8_31, // #47391
      BrightBlockCouplingOptimization: common.UInt8_31, // #47404
      FirstSweepBiasElimination: common.UInt8_31,
    }),
    t.partial({
      GrayHorizontalStripesEliminateLow: common.Bool, // #47300
      LowAshColorCastCompensation: common.UInt8, // #47326
      AdvancedRLowAshColorCastCompensation2: common.UInt8, // #47417
      GradientCompensation: common.UInt8, // #47430
      GradientCompensationOne: common.UInt8,
    }),
  ],
  'Chip5253BExtendPropertyBase',
);
/**
 * Codec for {@link Chip5253BExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:47214
 */
export const Chip5253BExtendProperty = t.intersection(
  [Chip5253BExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('Chip5253BExtendProperty') })],
  'Chip5253BExtendProperty',
);
export interface Chip5253BExtendProperty extends t.TypeOf<typeof Chip5253BExtendProperty> {}
