import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipDP3246ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #4621
      ChipLibVersion: common.UInt8, // #4623
      FirstRegValue: common.UInt16, // #4625
      SecondRegValue: common.UInt16, // #4627
      ThirdRegValue: common.UInt16, // #4629
      FourthRegValue: common.UInt16, // #4631
      GammaSmoothingLevel: common.UInt8, // #4633
      CurrentGain: common.UInt16, // #4645
      ConstantCurrentOutputInflectionPointGrade: common.UInt8, // #4657
      ShadowEliminationLevelEnable: common.Bool, // #4669
      ShadowEliminationLevel: common.UInt8, // #4681
      ErrorCurrentGain: common.UInt16, // #4693
    }),
  ],
  'ChipDP3246ExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3246ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3246.decompiled.cs:4618
 */
export const ChipDP3246ExtendProperty = t.intersection(
  [
    ChipDP3246ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3246ExtendProperty') }),
  ],
  'ChipDP3246ExtendProperty',
);
export interface ChipDP3246ExtendProperty extends t.TypeOf<typeof ChipDP3246ExtendProperty> {}
