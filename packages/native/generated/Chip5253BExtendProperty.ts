import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip5253BExtendPropertyBase: t.Type<
  Chip5253BExtendPropertyBase,
  Chip5253BExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      FirstSweepElimination: common.UInt8_31, // #49639
      UnderEliminateGhost: common.UInt8_31, // #49652
      UnderEliminateGhostingEnhancedMode: common.Bool_true, // #49665
      LowAshEnhanceUniformity: common.Bool_true, // #49704
      AdvancedRLowAshColorCastCompensation1: common.UInt8_31, // #49730
      AdvancedRLowAshColorCastCompensation3: common.UInt8_31, // #49743
      DislodgeBadPointsGrade: common.UInt8_1, // #49756
      TextGhostElimination: common.UInt8_31, // #49769
      CrossCouplingOptimization: common.UInt8_31, // #49782
      BrightBlockCouplingOptimization: common.UInt8_31, // #49795
      FirstSweepBiasElimination: common.UInt8_31,
    }),
    t.partial({
      GrayHorizontalStripesEliminateLow: common.Bool, // #49691
      LowAshColorCastCompensation: common.UInt8, // #49717
      AdvancedRLowAshColorCastCompensation2: common.UInt8, // #49808
      GradientCompensation: common.UInt8, // #49821
      GradientCompensationOne: common.UInt8,
    }),
  ],
  'Chip5253BExtendPropertyBase',
);
/**
 * Codec for {@link Chip5253BExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:49606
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
export interface Chip5253BExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface Chip5253BExtendProperty extends Chip5253BExtendPropertyBase {
  '@_xsi:type'?: 'Chip5253BExtendProperty';
}
export interface Chip5253BExtendPropertyEncoded extends Chip5253BExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'Chip5253BExtendProperty';
}
