import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3246CommonExtendPropertyBase: t.Type<
  ChipDP3246CommonExtendPropertyBase,
  ChipDP3246CommonExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #4220
      ChipLibVersion: common.UInt8, // #4222
      FirstRegValue: common.UInt16, // #4224
      SecondRegValue: common.UInt16, // #4226
      ThirdRegValue: common.UInt16, // #4228
      FourthRegValue: common.UInt16, // #4230
      GammaSmoothingLevel: common.UInt8, // #4232
      CurrentGain: common.UInt16, // #4244
      ConstantCurrentOutputInflectionPointGrade: common.UInt8, // #4256
      ShadowEliminationLevelEnable: common.Bool, // #4268
      ShadowEliminationLevel: common.UInt8, // #4280
      ErrorCurrentGain: common.UInt16, // #4292
    }),
  ],
  'ChipDP3246CommonExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3246CommonExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3246Common.decompiled.cs:4219
 */
export const ChipDP3246CommonExtendProperty: t.Type<
  ChipDP3246CommonExtendProperty,
  ChipDP3246CommonExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3246CommonExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3246CommonExtendProperty') }),
  ],
  'ChipDP3246CommonExtendProperty',
);
export interface ChipDP3246CommonExtendPropertyBase extends ChipBaseExtendPropey {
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
export interface ChipDP3246CommonExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipDP3246CommonExtendProperty extends ChipDP3246CommonExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3246CommonExtendProperty';
}
export interface ChipDP3246CommonExtendPropertyEncoded extends ChipDP3246CommonExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3246CommonExtendProperty';
}
