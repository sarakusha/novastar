import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6518ExtendPropertyBase: t.Type<
  ChipFM6518ExtendPropertyBase,
  ChipFM6518ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RegFirst: common.UInt16, // #2791
      RegSecond: common.UInt16, // #2793
      RegThird: common.UInt16, // #2795
      RegFourth: common.UInt16, // #2797
      RegFifth: common.UInt16, // #2799
      IsUseNewModule: common.Bool, // #2801
      ChipLibVersion: common.UInt8, // #2803
      LowGrayAdjustGrade: common.UInt8, // #2805
      IsLowGrayAdjust: common.Bool, // #2817
      IsElimateShadow: common.Bool, // #2829
      IsLowGrayCompensate: common.Bool, // #2841
      LowGrayCompensateGrade: common.UInt8, // #2853
      LowAshEnhanceUniformity: common.UInt8, // #2865
      IsFirstLineSlantsDark: common.Bool, // #2877
      FirstLineSlantsDarkOptimization: common.UInt8, // #2889
      IsAberrationOptimize: common.Bool, // #2902
      ChannelStaggering: common.UInt8, // #2914
      IsCouplingOptimize: common.Bool, // #2926
      CouplingOptimize: common.UInt8, // #2938
      IsClampEnhancement: common.Bool, // #2950
      IsShadowingEnhancement: common.Bool, // #2962
      ChannelOpeningSpeed: common.UInt8, // #2974
      ChannelClosingSpeed: common.UInt8, // #2986
      Gain: common.UInt16, // #2998
    }),
  ],
  'ChipFM6518ExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6518ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6518.decompiled.cs:2790
 */
export const ChipFM6518ExtendProperty: t.Type<
  ChipFM6518ExtendProperty,
  ChipFM6518ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6518ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6518ExtendProperty') }),
  ],
  'ChipFM6518ExtendProperty',
);
export interface ChipFM6518ExtendPropertyBase extends ChipBaseExtendPropey {
  RegFirst?: number;
  RegSecond?: number;
  RegThird?: number;
  RegFourth?: number;
  RegFifth?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  LowGrayAdjustGrade?: number;
  IsLowGrayAdjust?: boolean;
  IsElimateShadow?: boolean;
  IsLowGrayCompensate?: boolean;
  LowGrayCompensateGrade?: number;
  LowAshEnhanceUniformity?: number;
  IsFirstLineSlantsDark?: boolean;
  FirstLineSlantsDarkOptimization?: number;
  IsAberrationOptimize?: boolean;
  ChannelStaggering?: number;
  IsCouplingOptimize?: boolean;
  CouplingOptimize?: number;
  IsClampEnhancement?: boolean;
  IsShadowingEnhancement?: boolean;
  ChannelOpeningSpeed?: number;
  ChannelClosingSpeed?: number;
  Gain?: number;
}
export interface ChipFM6518ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegFirst?: number;
  RegSecond?: number;
  RegThird?: number;
  RegFourth?: number;
  RegFifth?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  LowGrayAdjustGrade?: number;
  IsLowGrayAdjust?: boolean;
  IsElimateShadow?: boolean;
  IsLowGrayCompensate?: boolean;
  LowGrayCompensateGrade?: number;
  LowAshEnhanceUniformity?: number;
  IsFirstLineSlantsDark?: boolean;
  FirstLineSlantsDarkOptimization?: number;
  IsAberrationOptimize?: boolean;
  ChannelStaggering?: number;
  IsCouplingOptimize?: boolean;
  CouplingOptimize?: number;
  IsClampEnhancement?: boolean;
  IsShadowingEnhancement?: boolean;
  ChannelOpeningSpeed?: number;
  ChannelClosingSpeed?: number;
  Gain?: number;
}
export interface ChipFM6518ExtendProperty extends ChipFM6518ExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6518ExtendProperty';
}
export interface ChipFM6518ExtendPropertyEncoded extends ChipFM6518ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6518ExtendProperty';
}
