import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipICND2159ExtendPropertyBase: t.Type<
  ChipICND2159ExtendPropertyBase,
  ChipICND2159ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #3114
      ChipLibVersion: common.UInt8, // #3116
      FirstRegValue: common.UInt16, // #3118
      SecondRegValue: common.UInt16, // #3120
      ThirdRegValue: common.UInt16, // #3122
      FourthRegValue: common.UInt16, // #3124
      LowAshPitsImprove: common.UInt8, // #3126
      IsAberrationOptimize: common.Bool, // #3138
      IsElimateShadow: common.Bool, // #3150
      LowGrayAdjustGrade: common.UInt8, // #3162
      IsLowGrayAdjust: common.Bool, // #3174
      LowGrayCompensateGrade: common.UInt8, // #3186
      IsLowGrayCompensate: common.Bool, // #3198
      FirstLineSlantsDarkOpt: common.UInt8, // #3210
      CurrentGain: common.UInt16, // #3222
    }),
  ],
  'ChipICND2159ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2159ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2159.decompiled.cs:3113
 */
export const ChipICND2159ExtendProperty: t.Type<
  ChipICND2159ExtendProperty,
  ChipICND2159ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2159ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2159ExtendProperty') }),
  ],
  'ChipICND2159ExtendProperty',
);
export interface ChipICND2159ExtendPropertyBase extends ChipBaseExtendPropey {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
  LowAshPitsImprove?: number;
  IsAberrationOptimize?: boolean;
  IsElimateShadow?: boolean;
  LowGrayAdjustGrade?: number;
  IsLowGrayAdjust?: boolean;
  LowGrayCompensateGrade?: number;
  IsLowGrayCompensate?: boolean;
  FirstLineSlantsDarkOpt?: number;
  CurrentGain?: number;
}
export type ChipICND2159ExtendPropertyBaseEncoded = ChipICND2159ExtendPropertyBase;
export interface ChipICND2159ExtendProperty extends ChipICND2159ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2159ExtendProperty';
}
export type ChipICND2159ExtendPropertyEncoded = ChipICND2159ExtendProperty;
