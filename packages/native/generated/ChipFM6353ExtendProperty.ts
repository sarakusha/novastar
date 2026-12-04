import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6353ExtendPropertyBase: t.Type<
  ChipFM6353ExtendPropertyBase,
  ChipFM6353ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegFirst: common.withDefault(common.UInt16, 7536), // #963
      RegSecond: common.withDefault(common.UInt16, 64853), // #976
      RegThird: common.withDefault(common.UInt16, 16391), // #989
      RegFourth: common.withDefault(common.UInt16, 64),
    }),
    t.partial({
      LowAshPitsImprove: common.UInt8, // #1015
      IsElimateShadow: common.Bool, // #1028
      Gain: common.UInt16, // #1041
      LowGrayAdjustGrade: common.UInt8, // #1054
      IsLowGrayAdjust: common.Bool, // #1067
      IsLowGrayCompensate: common.Bool, // #1080
      LowGrayCompensateGrade: common.UInt8, // #1093
      IsFirstLineSlantsDark: common.Bool, // #1106
      FirstLineSlantsDarkOptimization: common.UInt8, // #1119
      IsUseNewModule: common.Bool,
    }),
  ],
  'ChipFM6353ExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6353ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6353.decompiled.cs:954
 */
export const ChipFM6353ExtendProperty: t.Type<
  ChipFM6353ExtendProperty,
  ChipFM6353ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6353ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6353ExtendProperty') }),
  ],
  'ChipFM6353ExtendProperty',
);
export interface ChipFM6353ExtendPropertyBase extends ChipBaseExtendPropey {
  RegFirst: number;
  RegSecond: number;
  RegThird: number;
  RegFourth: number;
  LowAshPitsImprove?: number;
  IsElimateShadow?: boolean;
  Gain?: number;
  LowGrayAdjustGrade?: number;
  IsLowGrayAdjust?: boolean;
  IsLowGrayCompensate?: boolean;
  LowGrayCompensateGrade?: number;
  IsFirstLineSlantsDark?: boolean;
  FirstLineSlantsDarkOptimization?: number;
  IsUseNewModule?: boolean;
}
export interface ChipFM6353ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegFirst: number;
  RegSecond: number;
  RegThird: number;
  RegFourth: number;
  LowAshPitsImprove?: number;
  IsElimateShadow?: boolean;
  Gain?: number;
  LowGrayAdjustGrade?: number;
  IsLowGrayAdjust?: boolean;
  IsLowGrayCompensate?: boolean;
  LowGrayCompensateGrade?: number;
  IsFirstLineSlantsDark?: boolean;
  FirstLineSlantsDarkOptimization?: number;
  IsUseNewModule?: boolean;
}
export interface ChipFM6353ExtendProperty extends ChipFM6353ExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6353ExtendProperty';
}
export interface ChipFM6353ExtendPropertyEncoded extends ChipFM6353ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6353ExtendProperty';
}
