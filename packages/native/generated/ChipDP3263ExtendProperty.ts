import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipDP3263ExtendPropertyBase: t.Type<
  ChipDP3263ExtendPropertyBase,
  ChipDP3263ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_7, // #3035
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #3039
      SecondRegValue: common.UInt16, // #3041
      ConstantCurrentOutputInflectionPointGrade: common.UInt8, // #3043
      ErrConstantCurrentOutputInflectionPointGrade: common.UInt8, // #3055
      LowGreyPittingOptimization: common.UInt8, // #3067
      GammaSmoothingLevelCoarse: common.UInt8, // #3088
      GammaSmoothingLevelExquisite: common.UInt8, // #3100
      GammaSmoothingLevelCoarseEn: common.Bool, // #3112
      GammaSmoothingLevelExquisiteEn: common.Bool, // #3128
      ShadowEliminationLevelEnable: common.Bool, // #3144
      ShadowEliminationLevel: common.UInt8, // #3160
      CouplingOptimization: common.Bool, // #3172
      CouplingOptimizationLevelEn: common.Bool, // #3188
      CouplingOptimizationLevel: common.UInt8, // #3204
      CouplingCoefficient7_4: common.UInt8, // #3216
      CouplingCoefficient3_0: common.UInt8, // #3228
      FailureLEDElimination: common.Bool, // #3240
      CurrentGain: common.UInt16,
    }),
  ],
  'ChipDP3263ExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3263ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3263.decompiled.cs:3034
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
export type ChipDP3263ExtendPropertyBaseEncoded = ChipDP3263ExtendPropertyBase;
export interface ChipDP3263ExtendProperty extends ChipDP3263ExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3263ExtendProperty';
}
export type ChipDP3263ExtendPropertyEncoded = ChipDP3263ExtendProperty;
