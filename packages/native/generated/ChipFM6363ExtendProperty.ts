import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6363ExtendPropertyBase: t.Type<
  ChipFM6363ExtendPropertyBase,
  ChipFM6363ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RegFirst: common.UInt16, // #895
      RegSecond: common.UInt16, // #897
      RegThird: common.UInt16, // #899
      RegFourth: common.UInt16, // #901
      RegFifth: common.UInt16, // #903
      RegSixth: common.UInt16, // #905
      FirstLineSlantsDarkOptimization: common.UInt8, // #907
      LowGrayAdjustGrade: common.UInt8, // #919
      IsLowGrayAdjust: common.Bool, // #931
      IsElimateShadow: common.Bool, // #943
      IsLowGrayCompensate: common.Bool, // #955
      LowGrayCompensateGrade: common.UInt8, // #967
      Gain: common.UInt16, // #979
      ErrorCurrentGain: common.UInt16, // #993
      IsFirstLineSlantsDark: common.Bool, // #1007
      LoadMistake: common.UInt8, // #1019
      CouplingElimination: common.UInt8, // #1031
      CouplingEliminationEn: common.Bool, // #1043
      LoadOpenSpeed: common.UInt8, // #1055
      LoadCloseSpeed: common.UInt8, // #1067
      ShadowEliminationEnhanced: common.Bool, // #1079
      IsClampEnhancement: common.Bool, // #1091
      IsUseNewModule: common.Bool, // #1103
      ChipLibVersion: common.UInt8, // #1105
    }),
  ],
  'ChipFM6363ExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6363ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6363.decompiled.cs:894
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
export interface ChipFM6363ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipFM6363ExtendProperty extends ChipFM6363ExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6363ExtendProperty';
}
export interface ChipFM6363ExtendPropertyEncoded extends ChipFM6363ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6363ExtendProperty';
}
