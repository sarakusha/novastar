import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipSM16388ExtendPropertyBase: t.Type<
  ChipSM16388ExtendPropertyBase,
  ChipSM16388ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
export const ChipSM16388ExtendProperty: t.Type<
  ChipSM16388ExtendProperty,
  ChipSM16388ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16388ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16388ExtendProperty') }),
  ],
  'ChipSM16388ExtendProperty',
);
export interface ChipSM16388ExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  ShadowEliminationLevel_1?: number;
  ShadowEliminationTime_1?: number;
  ShadowEliminationEnable_2?: boolean;
  ShadowEliminationLevel_2?: number;
  ShadowEliminationEnable_3?: boolean;
  ShadowEliminationLevel_3?: number;
  FirstLineDarkCompensationLevel?: number;
  FirstLineDarkCompensationTime?: number;
  LowGrayCompsention1?: number;
  LowGrayCompsention2?: number;
  LowGrayHorizontalStripesImproved?: number;
  CoupledEnhancementModeEn?: boolean;
  CouplingOptimization_1?: number;
  CouplingOptimization_2?: number;
  EnergySavingMode?: number;
  GrayScaleUniformity?: number;
  CrossEliminationLevel?: number;
}
export type ChipSM16388ExtendPropertyBaseEncoded = ChipSM16388ExtendPropertyBase;
export interface ChipSM16388ExtendProperty extends ChipSM16388ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16388ExtendProperty';
}
export type ChipSM16388ExtendPropertyEncoded = ChipSM16388ExtendProperty;
