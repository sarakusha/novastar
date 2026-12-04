import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipSM16388ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      ShadowEliminationLevel_1: common.UInt8, // #3298
      ShadowEliminationTime_1: common.UInt8, // #3310
      ShadowEliminationEnable_2: common.Bool, // #3322
      ShadowEliminationLevel_2: common.UInt8, // #3334
      ShadowEliminationEnable_3: common.Bool, // #3346
      ShadowEliminationLevel_3: common.UInt8, // #3358
      FirstLineDarkCompensationLevel: common.UInt8, // #3370
      FirstLineDarkCompensationTime: common.UInt8, // #3382
      LowGrayCompsention1: common.UInt8, // #3394
      LowGrayCompsention2: common.UInt8, // #3406
      LowGrayHorizontalStripesImproved: common.UInt8, // #3418
      CoupledEnhancementModeEn: common.Bool, // #3430
      CouplingOptimization_1: common.UInt8, // #3442
      CouplingOptimization_2: common.UInt16, // #3454
      EnergySavingMode: common.UInt8, // #3466
      GrayScaleUniformity: common.UInt8, // #3478
      CrossEliminationLevel: common.UInt8,
    }),
  ],
  'ChipSM16388ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16388ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16388.decompiled.cs:3292
 */
export const ChipSM16388ExtendProperty = t.intersection(
  [
    ChipSM16388ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16388ExtendProperty') }),
  ],
  'ChipSM16388ExtendProperty',
);
export interface ChipSM16388ExtendProperty extends t.TypeOf<typeof ChipSM16388ExtendProperty> {}
