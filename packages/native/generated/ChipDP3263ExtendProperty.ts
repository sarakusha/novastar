import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipDP3263ExtendPropertyBase = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3263.decompiled.cs:3032
 */
export const ChipDP3263ExtendProperty = t.intersection(
  [
    ChipDP3263ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3263ExtendProperty') }),
  ],
  'ChipDP3263ExtendProperty',
);
export interface ChipDP3263ExtendProperty extends t.TypeOf<typeof ChipDP3263ExtendProperty> {}
