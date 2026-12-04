import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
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
      ShadowEliminationLevel_1: common.UInt8, // #3291
      ShadowEliminationTime_1: common.UInt8, // #3303
      ShadowEliminationEnable_2: common.Bool, // #3315
      ShadowEliminationLevel_2: common.UInt8, // #3327
      ShadowEliminationEnable_3: common.Bool, // #3339
      ShadowEliminationLevel_3: common.UInt8, // #3351
      FirstLineDarkCompensationLevel: common.UInt8, // #3363
      FirstLineDarkCompensationTime: common.UInt8, // #3375
      LowGrayCompsention1: common.UInt8, // #3387
      LowGrayCompsention2: common.UInt8, // #3399
      LowGrayHorizontalStripesImproved: common.UInt8, // #3411
      CoupledEnhancementModeEn: common.Bool, // #3423
      CouplingOptimization_1: common.UInt8, // #3435
      CouplingOptimization_2: common.UInt16, // #3447
      EnergySavingMode: common.UInt8, // #3459
      GrayScaleUniformity: common.UInt8, // #3471
      CrossEliminationLevel: common.UInt8,
    }),
  ],
  'ChipSM16388ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16388ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16388.decompiled.cs:3286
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
export interface ChipSM16388ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipSM16388ExtendProperty extends ChipSM16388ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16388ExtendProperty';
}
export interface ChipSM16388ExtendPropertyEncoded extends ChipSM16388ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16388ExtendProperty';
}
