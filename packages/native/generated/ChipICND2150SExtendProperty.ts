import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2150SExtendPropertyBase: t.Type<
  ChipICND2150SExtendPropertyBase,
  ChipICND2150SExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #2345
      ChipLibVersion: common.UInt8, // #2347
      FirstRegValue: common.UInt16, // #2349
      SecondRegValue: common.UInt16, // #2351
      ThirdRegValue: common.UInt16, // #2353
      FourthRegValue: common.UInt16, // #2355
      LowAshPitsImprove: common.UInt8, // #2357
      IsAberrationOptimize: common.Bool, // #2369
      IsElimateShadow: common.Bool, // #2385
      LowGrayAdjustGrade: common.UInt8, // #2401
      IsLowGrayAdjust: common.Bool, // #2413
      LowGrayCompensateGrade: common.UInt8, // #2429
      IsLowGrayCompensate: common.Bool, // #2441
      FirstLineSlantsDarkOpt: common.UInt8, // #2457
      CurrentGain: common.UInt16, // #2469
    }),
  ],
  'ChipICND2150SExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2150SExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2150S.decompiled.cs:2344
 */
export const ChipICND2150SExtendProperty: t.Type<
  ChipICND2150SExtendProperty,
  ChipICND2150SExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2150SExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2150SExtendProperty') }),
  ],
  'ChipICND2150SExtendProperty',
);
export interface ChipICND2150SExtendPropertyBase extends ChipBaseExtendPropey {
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
export interface ChipICND2150SExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipICND2150SExtendProperty extends ChipICND2150SExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2150SExtendProperty';
}
export interface ChipICND2150SExtendPropertyEncoded extends ChipICND2150SExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2150SExtendProperty';
}
