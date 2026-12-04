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
      EliminateAfterLow: common.UInt8, // #48378
      FirstSweepEliminationMaster: common.UInt8, // #48391
      FirstSweepEliminationMedium: common.Bool, // #48404
      FirstSweepEliminationSecond: common.UInt8, // #48417
      LowAshColorCompensationOne: common.UInt8, // #48430
      LowAshColorCompensationTwo: common.UInt8, // #48443
      LowAshEnhanceUniformity: common.Bool, // #48456
      GrayHorizontalStripesEliminate: common.Bool, // #48469
      EnhancedModeOne: common.Bool, // #48482
      SlowOpen: common.Bool, // #48495
      SwapErrorPoint: common.UInt8, // #48508
      EnhancedModeTwo: common.Bool, // #48521
      RedRegValueConfigThird: common.UInt16, // #48534
      GreenRegValueConfigThird: common.UInt16, // #48547
      BlueRegValueConfigThird: common.UInt16, // #48560
      VRedRegValueConfigThird: common.UInt16, // #48573
    }),
  ],
  'Chip5153ExtendPropertyBase',
);
/**
 * Codec for {@link Chip5153ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:48345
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
