import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipFM6363ExtendPropertyBase: t.Type<
  ChipFM6363ExtendPropertyBase,
  ChipFM6363ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RegFirst: common.UInt16, // #896
      RegSecond: common.UInt16, // #898
      RegThird: common.UInt16, // #900
      RegFourth: common.UInt16, // #902
      RegFifth: common.UInt16, // #904
      RegSixth: common.UInt16, // #906
      FirstLineSlantsDarkOptimization: common.UInt8, // #908
      LowGrayAdjustGrade: common.UInt8, // #920
      IsLowGrayAdjust: common.Bool, // #932
      IsElimateShadow: common.Bool, // #944
      IsLowGrayCompensate: common.Bool, // #956
      LowGrayCompensateGrade: common.UInt8, // #968
      Gain: common.UInt16, // #980
      ErrorCurrentGain: common.UInt16, // #994
      IsFirstLineSlantsDark: common.Bool, // #1008
      LoadMistake: common.UInt8, // #1020
      CouplingElimination: common.UInt8, // #1032
      CouplingEliminationEn: common.Bool, // #1044
      LoadOpenSpeed: common.UInt8, // #1056
      LoadCloseSpeed: common.UInt8, // #1068
      ShadowEliminationEnhanced: common.Bool, // #1080
      IsClampEnhancement: common.Bool, // #1092
      IsUseNewModule: common.Bool, // #1104
      ChipLibVersion: common.UInt8, // #1106
    }),
  ],
  'ChipFM6363ExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6363ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6363.decompiled.cs:893
 */
export const ChipFM6363ExtendProperty: t.Type<
  ChipFM6363ExtendProperty,
  ChipFM6363ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6363ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6363ExtendProperty') }),
  ],
  'ChipFM6363ExtendProperty',
);
export interface ChipFM6363ExtendPropertyBase extends ChipBaseExtendPropey {
  RegFirst?: number;
  RegSecond?: number;
  RegThird?: number;
  RegFourth?: number;
  RegFifth?: number;
  RegSixth?: number;
  FirstLineSlantsDarkOptimization?: number;
  LowGrayAdjustGrade?: number;
  IsLowGrayAdjust?: boolean;
  IsElimateShadow?: boolean;
  IsLowGrayCompensate?: boolean;
  LowGrayCompensateGrade?: number;
  Gain?: number;
  ErrorCurrentGain?: number;
  IsFirstLineSlantsDark?: boolean;
  LoadMistake?: number;
  CouplingElimination?: number;
  CouplingEliminationEn?: boolean;
  LoadOpenSpeed?: number;
  LoadCloseSpeed?: number;
  ShadowEliminationEnhanced?: boolean;
  IsClampEnhancement?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export type ChipFM6363ExtendPropertyBaseEncoded = ChipFM6363ExtendPropertyBase;
export interface ChipFM6363ExtendProperty extends ChipFM6363ExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6363ExtendProperty';
}
export type ChipFM6363ExtendPropertyEncoded = ChipFM6363ExtendProperty;
