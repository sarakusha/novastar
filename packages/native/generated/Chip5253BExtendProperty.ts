import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const Chip5253BExtendPropertyBase: t.Type<
  Chip5253BExtendPropertyBase,
  Chip5253BExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:47215
 */
export const Chip5253BExtendProperty: t.Type<
  Chip5253BExtendProperty,
  Chip5253BExtendPropertyEncoded,
  unknown
> = t.intersection(
  [Chip5253BExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('Chip5253BExtendProperty') })],
  'Chip5253BExtendProperty',
);
export interface Chip5253BExtendPropertyBase extends ChipBaseExtendPropey {
  FirstSweepElimination: number;
  UnderEliminateGhost: number;
  UnderEliminateGhostingEnhancedMode: boolean;
  LowAshEnhanceUniformity: boolean;
  GrayHorizontalStripesEliminateLow?: boolean;
  LowAshColorCastCompensation?: number;
  AdvancedRLowAshColorCastCompensation1: number;
  AdvancedRLowAshColorCastCompensation2?: number;
  AdvancedRLowAshColorCastCompensation3: number;
  DislodgeBadPointsGrade: number;
  TextGhostElimination: number;
  CrossCouplingOptimization: number;
  BrightBlockCouplingOptimization: number;
  FirstSweepBiasElimination: number;
  GradientCompensation?: number;
  GradientCompensationOne?: number;
}
export type Chip5253BExtendPropertyBaseEncoded = Chip5253BExtendPropertyBase;
export interface Chip5253BExtendProperty extends Chip5253BExtendPropertyBase {
  '@_xsi:type'?: 'Chip5253BExtendProperty';
}
export type Chip5253BExtendPropertyEncoded = Chip5253BExtendProperty;
