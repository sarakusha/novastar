import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipSM16369ExtendPropertyBase: t.Type<
  ChipSM16369ExtendPropertyBase,
  ChipSM16369ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      ShadowEliminationLevel_1: common.UInt8, // #960
      ShadowEliminationTime_1: common.UInt8, // #972
      ShadowEliminationEnable_2: common.Bool, // #984
      ShadowEliminationLevel_2: common.UInt8, // #996
      ShadowEliminationEnable_3: common.Bool, // #1008
      ShadowEliminationLevel_3: common.UInt8, // #1020
      FirstLineDarkCompensationLevel: common.UInt8, // #1032
      FirstLineDarkCompensationTime: common.UInt8, // #1044
      LowGrayCompsention1: common.UInt8, // #1056
      LowGrayCompsention2: common.UInt8, // #1068
      LowGrayHorizontalStripesImproved: common.UInt8, // #1080
      CoupledEnhancementModeEn: common.Bool, // #1092
      CouplingOptimization_1: common.UInt8, // #1104
      CouplingOptimization_2: common.UInt16, // #1116
      EnergySavingMode: common.UInt8, // #1128
      GrayScaleUniformity: common.UInt8, // #1140
      CrossEliminationLevel: common.UInt8,
    }),
  ],
  'ChipSM16369ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16369ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16369.decompiled.cs:954
 */
export const ChipSM16369ExtendProperty: t.Type<
  ChipSM16369ExtendProperty,
  ChipSM16369ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16369ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16369ExtendProperty') }),
  ],
  'ChipSM16369ExtendProperty',
);
export interface ChipSM16369ExtendPropertyBase extends ChipBaseExtendPropey {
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
export type ChipSM16369ExtendPropertyBaseEncoded = ChipSM16369ExtendPropertyBase;
export interface ChipSM16369ExtendProperty extends ChipSM16369ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16369ExtendProperty';
}
export type ChipSM16369ExtendPropertyEncoded = ChipSM16369ExtendProperty;
