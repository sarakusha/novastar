import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3246ExtendPropertyBase: t.Type<
  ChipDP3246ExtendPropertyBase,
  ChipDP3246ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3246.decompiled.cs:4620
 */
export const ChipDP3246ExtendProperty: t.Type<
  ChipDP3246ExtendProperty,
  ChipDP3246ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3246ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3246ExtendProperty') }),
  ],
  'ChipDP3246ExtendProperty',
);
export interface ChipDP3246ExtendPropertyBase extends ChipBaseExtendPropey {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
  GammaSmoothingLevel?: number;
  CurrentGain?: number;
  ConstantCurrentOutputInflectionPointGrade?: number;
  ShadowEliminationLevelEnable?: boolean;
  ShadowEliminationLevel?: number;
  ErrorCurrentGain?: number;
}
export interface ChipDP3246ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
  GammaSmoothingLevel?: number;
  CurrentGain?: number;
  ConstantCurrentOutputInflectionPointGrade?: number;
  ShadowEliminationLevelEnable?: boolean;
  ShadowEliminationLevel?: number;
  ErrorCurrentGain?: number;
}
export interface ChipDP3246ExtendProperty extends ChipDP3246ExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3246ExtendProperty';
}
export interface ChipDP3246ExtendPropertyEncoded extends ChipDP3246ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3246ExtendProperty';
}
