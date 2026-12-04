import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3263ExtendPropertyBase: t.Type<
  ChipDP3263ExtendPropertyBase,
  ChipDP3263ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_7, // #3036
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #3040
      SecondRegValue: common.UInt16, // #3042
      ConstantCurrentOutputInflectionPointGrade: common.UInt8, // #3044
      ErrConstantCurrentOutputInflectionPointGrade: common.UInt8, // #3056
      LowGreyPittingOptimization: common.UInt8, // #3068
      GammaSmoothingLevelCoarse: common.UInt8, // #3089
      GammaSmoothingLevelExquisite: common.UInt8, // #3101
      GammaSmoothingLevelCoarseEn: common.Bool, // #3113
      GammaSmoothingLevelExquisiteEn: common.Bool, // #3129
      ShadowEliminationLevelEnable: common.Bool, // #3145
      ShadowEliminationLevel: common.UInt8, // #3161
      CouplingOptimization: common.Bool, // #3173
      CouplingOptimizationLevelEn: common.Bool, // #3189
      CouplingOptimizationLevel: common.UInt8, // #3205
      CouplingCoefficient7_4: common.UInt8, // #3217
      CouplingCoefficient3_0: common.UInt8, // #3229
      FailureLEDElimination: common.Bool, // #3241
      CurrentGain: common.UInt16,
    }),
  ],
  'ChipDP3263ExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3263ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3263.decompiled.cs:3035
 */
export const ChipDP3263ExtendProperty: t.Type<
  ChipDP3263ExtendProperty,
  ChipDP3263ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3263ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3263ExtendProperty') }),
  ],
  'ChipDP3263ExtendProperty',
);
export interface ChipDP3263ExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  FirstRegValue?: number;
  SecondRegValue?: number;
  ConstantCurrentOutputInflectionPointGrade?: number;
  ErrConstantCurrentOutputInflectionPointGrade?: number;
  LowGreyPittingOptimization?: number;
  GammaSmoothingLevelCoarse?: number;
  GammaSmoothingLevelExquisite?: number;
  GammaSmoothingLevelCoarseEn?: boolean;
  GammaSmoothingLevelExquisiteEn?: boolean;
  ShadowEliminationLevelEnable?: boolean;
  ShadowEliminationLevel?: number;
  CouplingOptimization?: boolean;
  CouplingOptimizationLevelEn?: boolean;
  CouplingOptimizationLevel?: number;
  CouplingCoefficient7_4?: number;
  CouplingCoefficient3_0?: number;
  FailureLEDElimination?: boolean;
  CurrentGain?: number;
}
export interface ChipDP3263ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RegisterArray: number[];
  FirstRegValue?: number;
  SecondRegValue?: number;
  ConstantCurrentOutputInflectionPointGrade?: number;
  ErrConstantCurrentOutputInflectionPointGrade?: number;
  LowGreyPittingOptimization?: number;
  GammaSmoothingLevelCoarse?: number;
  GammaSmoothingLevelExquisite?: number;
  GammaSmoothingLevelCoarseEn?: boolean;
  GammaSmoothingLevelExquisiteEn?: boolean;
  ShadowEliminationLevelEnable?: boolean;
  ShadowEliminationLevel?: number;
  CouplingOptimization?: boolean;
  CouplingOptimizationLevelEn?: boolean;
  CouplingOptimizationLevel?: number;
  CouplingCoefficient7_4?: number;
  CouplingCoefficient3_0?: number;
  FailureLEDElimination?: boolean;
  CurrentGain?: number;
}
export interface ChipDP3263ExtendProperty extends ChipDP3263ExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3263ExtendProperty';
}
export interface ChipDP3263ExtendPropertyEncoded extends ChipDP3263ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3263ExtendProperty';
}
