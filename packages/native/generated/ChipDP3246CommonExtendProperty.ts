import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipDP3246CommonExtendPropertyBase: t.Type<
  ChipDP3246CommonExtendPropertyBase,
  ChipDP3246CommonExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #4187
      ChipLibVersion: common.UInt8, // #4189
      FirstRegValue: common.UInt16, // #4191
      SecondRegValue: common.UInt16, // #4193
      ThirdRegValue: common.UInt16, // #4195
      FourthRegValue: common.UInt16, // #4197
      GammaSmoothingLevel: common.UInt8, // #4199
      CurrentGain: common.UInt16, // #4211
      ConstantCurrentOutputInflectionPointGrade: common.UInt8, // #4223
      ShadowEliminationLevelEnable: common.Bool, // #4235
      ShadowEliminationLevel: common.UInt8, // #4247
      ErrorCurrentGain: common.UInt16, // #4259
    }),
  ],
  'ChipDP3246CommonExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3246CommonExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3246Common.decompiled.cs:4184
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
export type ChipDP3246CommonExtendPropertyBaseEncoded = ChipDP3246CommonExtendPropertyBase;
export interface ChipDP3246CommonExtendProperty extends ChipDP3246CommonExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3246CommonExtendProperty';
}
export type ChipDP3246CommonExtendPropertyEncoded = ChipDP3246CommonExtendProperty;
