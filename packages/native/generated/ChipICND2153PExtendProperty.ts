import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2153PExtendPropertyBase: t.Type<
  ChipICND2153PExtendPropertyBase,
  ChipICND2153PExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #2351
      ChipLibVersion: common.UInt8, // #2353
      FirstRegValue: common.UInt16, // #2355
      SecondRegValue: common.UInt16, // #2357
      ThirdRegValue: common.UInt16, // #2359
      FourthRegValue: common.UInt16, // #2361
      LowAshPitsImprove: common.UInt8, // #2363
      IsAberrationOptimize: common.Bool, // #2375
      IsElimateShadow: common.Bool, // #2391
      LowGrayAdjustGrade: common.UInt8, // #2407
      IsLowGrayAdjust: common.Bool, // #2419
      LowGrayCompensateGrade: common.UInt8, // #2435
      IsLowGrayCompensate: common.Bool, // #2447
      FirstLineSlantsDarkOpt: common.UInt8, // #2463
      CurrentGain: common.UInt16, // #2475
    }),
  ],
  'ChipICND2153PExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2153PExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2153P.decompiled.cs:2350
 */
export const ChipICND2153PExtendProperty: t.Type<
  ChipICND2153PExtendProperty,
  ChipICND2153PExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2153PExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2153PExtendProperty') }),
  ],
  'ChipICND2153PExtendProperty',
);
export interface ChipICND2153PExtendPropertyBase extends ChipBaseExtendPropey {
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
export interface ChipICND2153PExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipICND2153PExtendProperty extends ChipICND2153PExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2153PExtendProperty';
}
export interface ChipICND2153PExtendPropertyEncoded extends ChipICND2153PExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2153PExtendProperty';
}
