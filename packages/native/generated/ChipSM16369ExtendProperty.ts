import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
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
      ShadowEliminationLevel_1: common.UInt8, // #985
      ShadowEliminationTime_1: common.UInt8, // #997
      ShadowEliminationEnable_2: common.Bool, // #1009
      ShadowEliminationLevel_2: common.UInt8, // #1021
      ShadowEliminationEnable_3: common.Bool, // #1033
      ShadowEliminationLevel_3: common.UInt8, // #1045
      FirstLineDarkCompensationLevel: common.UInt8, // #1057
      FirstLineDarkCompensationTime: common.UInt8, // #1069
      LowGrayCompsention1: common.UInt8, // #1081
      LowGrayCompsention2: common.UInt8, // #1093
      LowGrayHorizontalStripesImproved: common.UInt8, // #1105
      CoupledEnhancementModeEn: common.Bool, // #1117
      CouplingOptimization_1: common.UInt8, // #1129
      CouplingOptimization_2: common.UInt16, // #1141
      EnergySavingMode: common.UInt8, // #1153
      GrayScaleUniformity: common.UInt8, // #1165
      CrossEliminationLevel: common.UInt8,
    }),
  ],
  'ChipSM16369ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16369ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16369.decompiled.cs:980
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
export interface ChipSM16369ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipSM16369ExtendProperty extends ChipSM16369ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16369ExtendProperty';
}
export interface ChipSM16369ExtendPropertyEncoded extends ChipSM16369ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16369ExtendProperty';
}
