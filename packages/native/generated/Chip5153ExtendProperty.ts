import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  Chip5152ExtendPropertyBase,
  Chip5152ExtendPropertyBaseEncoded,
} from './Chip5152ExtendProperty';
export const Chip5153ExtendPropertyBase: t.Type<
  Chip5153ExtendPropertyBase,
  Chip5153ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    Chip5152ExtendPropertyBase,
    t.partial({
      EliminateAfterLow: common.UInt8, // #45987
      FirstSweepEliminationMaster: common.UInt8, // #46000
      FirstSweepEliminationMedium: common.Bool, // #46013
      FirstSweepEliminationSecond: common.UInt8, // #46026
      LowAshColorCompensationOne: common.UInt8, // #46039
      LowAshColorCompensationTwo: common.UInt8, // #46052
      LowAshEnhanceUniformity: common.Bool, // #46065
      GrayHorizontalStripesEliminate: common.Bool, // #46078
      EnhancedModeOne: common.Bool, // #46091
      SlowOpen: common.Bool, // #46104
      SwapErrorPoint: common.UInt8, // #46117
      EnhancedModeTwo: common.Bool, // #46130
      RedRegValueConfigThird: common.UInt16, // #46143
      GreenRegValueConfigThird: common.UInt16, // #46156
      BlueRegValueConfigThird: common.UInt16, // #46169
      VRedRegValueConfigThird: common.UInt16, // #46182
    }),
  ],
  'Chip5153ExtendPropertyBase',
);
/**
 * Codec for {@link Chip5153ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:45953
 */
export const Chip5153ExtendProperty: t.Type<
  Chip5153ExtendProperty,
  Chip5153ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [Chip5153ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('Chip5153ExtendProperty') })],
  'Chip5153ExtendProperty',
);
export interface Chip5153ExtendPropertyBase extends Chip5152ExtendPropertyBase {
  EliminateAfterLow?: number;
  FirstSweepEliminationMaster?: number;
  FirstSweepEliminationMedium?: boolean;
  FirstSweepEliminationSecond?: number;
  LowAshColorCompensationOne?: number;
  LowAshColorCompensationTwo?: number;
  LowAshEnhanceUniformity?: boolean;
  GrayHorizontalStripesEliminate?: boolean;
  EnhancedModeOne?: boolean;
  SlowOpen?: boolean;
  SwapErrorPoint?: number;
  EnhancedModeTwo?: boolean;
  RedRegValueConfigThird?: number;
  GreenRegValueConfigThird?: number;
  BlueRegValueConfigThird?: number;
  VRedRegValueConfigThird?: number;
}
export interface Chip5153ExtendPropertyBaseEncoded extends Chip5152ExtendPropertyBaseEncoded {
  EliminateAfterLow?: number;
  FirstSweepEliminationMaster?: number;
  FirstSweepEliminationMedium?: boolean;
  FirstSweepEliminationSecond?: number;
  LowAshColorCompensationOne?: number;
  LowAshColorCompensationTwo?: number;
  LowAshEnhanceUniformity?: boolean;
  GrayHorizontalStripesEliminate?: boolean;
  EnhancedModeOne?: boolean;
  SlowOpen?: boolean;
  SwapErrorPoint?: number;
  EnhancedModeTwo?: boolean;
  RedRegValueConfigThird?: number;
  GreenRegValueConfigThird?: number;
  BlueRegValueConfigThird?: number;
  VRedRegValueConfigThird?: number;
}
export interface Chip5153ExtendProperty extends Chip5153ExtendPropertyBase {
  '@_xsi:type'?: 'Chip5153ExtendProperty';
}
export interface Chip5153ExtendPropertyEncoded extends Chip5153ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'Chip5153ExtendProperty';
}
