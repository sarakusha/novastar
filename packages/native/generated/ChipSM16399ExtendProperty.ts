import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16399ExtendPropertyBase: t.Type<
  ChipSM16399ExtendPropertyBase,
  ChipSM16399ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_37, // #48
      REMOVEBADPOINTSLENGTH: common.Int32_7, // #50
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'), // #54
      RemoveBadPointsRegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #56
      ShadowEliminationLevel1: common.UInt8, // #58
      EliminationGhostedText: common.UInt8, // #70
      ShadowEliminationLevel2En: common.Bool, // #82
      ShadowEliminationLevel2: common.UInt8, // #94
      FirstLineDarkCompensationLevel: common.UInt8, // #106
      FirstLineDarkCompensationTime: common.UInt8, // #118
      LowAshUniformity: common.UInt8, // #130
      LowAshCompensation1: common.UInt8, // #142
      LowAshCompensation2: common.UInt8, // #154
      GradientTransitionOptimization1: common.UInt8, // #166
      GradientTransitionOptimization2: common.UInt8, // #178
      CrossCouplingToAdjust: common.UInt8, // #190
      LedShortCircuitOptimization1En: common.Bool, // #202
      LedShortCircuitOptimization1: common.UInt8, // #214
      LedShortCircuitOptimization2: common.UInt8, // #226
      LedShortCircuitOptimization3En: common.Bool, // #238
      LedShortCircuitOptimization3: common.UInt8, // #250
      CouplingOptimization: common.UInt8, // #262
      CrossVersionOptimization1: common.UInt16, // #274
      CrossVersionOptimization2En: common.Bool, // #287
      CrossVersionOptimization2: common.UInt8, // #299
      CouplingLevel: common.UInt16, // #311
      CrossEliminationLevel: common.UInt8, // #324
      Gain: common.Int32, // #336
      F0reg: common.UInt8, // #348
      F5reg: common.UInt8,
    }),
  ],
  'ChipSM16399ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16399ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16399.decompiled.cs:47
 */
export const ChipSM16399ExtendProperty: t.Type<
  ChipSM16399ExtendProperty,
  ChipSM16399ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16399ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16399ExtendProperty') }),
  ],
  'ChipSM16399ExtendProperty',
);
export interface ChipSM16399ExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  REMOVEBADPOINTSLENGTH: number;
  RegisterArray: number[];
  FirstRegValue?: number;
  RemoveBadPointsRegValue: number[];
  ShadowEliminationLevel1?: number;
  EliminationGhostedText?: number;
  ShadowEliminationLevel2En?: boolean;
  ShadowEliminationLevel2?: number;
  FirstLineDarkCompensationLevel?: number;
  FirstLineDarkCompensationTime?: number;
  LowAshUniformity?: number;
  LowAshCompensation1?: number;
  LowAshCompensation2?: number;
  GradientTransitionOptimization1?: number;
  GradientTransitionOptimization2?: number;
  CrossCouplingToAdjust?: number;
  LedShortCircuitOptimization1En?: boolean;
  LedShortCircuitOptimization1?: number;
  LedShortCircuitOptimization2?: number;
  LedShortCircuitOptimization3En?: boolean;
  LedShortCircuitOptimization3?: number;
  CouplingOptimization?: number;
  CrossVersionOptimization1?: number;
  CrossVersionOptimization2En?: boolean;
  CrossVersionOptimization2?: number;
  CouplingLevel?: number;
  CrossEliminationLevel?: number;
  Gain?: number;
  F0reg?: number;
  F5reg?: number;
}
export interface ChipSM16399ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  REMOVEBADPOINTSLENGTH: number;
  RegisterArray: number[];
  FirstRegValue?: number;
  RemoveBadPointsRegValue: number[];
  ShadowEliminationLevel1?: number;
  EliminationGhostedText?: number;
  ShadowEliminationLevel2En?: boolean;
  ShadowEliminationLevel2?: number;
  FirstLineDarkCompensationLevel?: number;
  FirstLineDarkCompensationTime?: number;
  LowAshUniformity?: number;
  LowAshCompensation1?: number;
  LowAshCompensation2?: number;
  GradientTransitionOptimization1?: number;
  GradientTransitionOptimization2?: number;
  CrossCouplingToAdjust?: number;
  LedShortCircuitOptimization1En?: boolean;
  LedShortCircuitOptimization1?: number;
  LedShortCircuitOptimization2?: number;
  LedShortCircuitOptimization3En?: boolean;
  LedShortCircuitOptimization3?: number;
  CouplingOptimization?: number;
  CrossVersionOptimization1?: number;
  CrossVersionOptimization2En?: boolean;
  CrossVersionOptimization2?: number;
  CouplingLevel?: number;
  CrossEliminationLevel?: number;
  Gain?: number;
  F0reg?: number;
  F5reg?: number;
}
export interface ChipSM16399ExtendProperty extends ChipSM16399ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16399ExtendProperty';
}
export interface ChipSM16399ExtendPropertyEncoded extends ChipSM16399ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16399ExtendProperty';
}
