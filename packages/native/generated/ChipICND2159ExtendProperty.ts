import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2159ExtendPropertyBase: t.Type<
  ChipICND2159ExtendPropertyBase,
  ChipICND2159ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #3123
      ChipLibVersion: common.UInt8, // #3125
      FirstRegValue: common.UInt16, // #3127
      SecondRegValue: common.UInt16, // #3129
      ThirdRegValue: common.UInt16, // #3131
      FourthRegValue: common.UInt16, // #3133
      LowAshPitsImprove: common.UInt8, // #3135
      IsAberrationOptimize: common.Bool, // #3147
      IsElimateShadow: common.Bool, // #3159
      LowGrayAdjustGrade: common.UInt8, // #3171
      IsLowGrayAdjust: common.Bool, // #3183
      LowGrayCompensateGrade: common.UInt8, // #3195
      IsLowGrayCompensate: common.Bool, // #3207
      FirstLineSlantsDarkOpt: common.UInt8, // #3219
      CurrentGain: common.UInt16, // #3231
    }),
  ],
  'ChipICND2159ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2159ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2159.decompiled.cs:3122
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
export interface ChipICND2159ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipICND2159ExtendProperty extends ChipICND2159ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2159ExtendProperty';
}
export interface ChipICND2159ExtendPropertyEncoded extends ChipICND2159ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2159ExtendProperty';
}
