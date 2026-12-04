import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link Chip5153ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:45953
 */
export const Chip5153ExtendProperty = t.partial(
  {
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
  },
  'Chip5153ExtendProperty',
);
export interface Chip5153ExtendProperty extends t.TypeOf<typeof Chip5153ExtendProperty> {}
