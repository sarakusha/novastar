import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipICND2150SExtendPropertyBase: t.Type<
  ChipICND2150SExtendPropertyBase,
  ChipICND2150SExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #2363
      ChipLibVersion: common.UInt8, // #2365
      FirstRegValue: common.UInt16, // #2367
      SecondRegValue: common.UInt16, // #2369
      ThirdRegValue: common.UInt16, // #2371
      FourthRegValue: common.UInt16, // #2373
      LowAshPitsImprove: common.UInt8, // #2375
      IsAberrationOptimize: common.Bool, // #2387
      IsElimateShadow: common.Bool, // #2403
      LowGrayAdjustGrade: common.UInt8, // #2419
      IsLowGrayAdjust: common.Bool, // #2431
      LowGrayCompensateGrade: common.UInt8, // #2447
      IsLowGrayCompensate: common.Bool, // #2459
      FirstLineSlantsDarkOpt: common.UInt8, // #2475
      CurrentGain: common.UInt16, // #2487
    }),
  ],
  'ChipICND2150SExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2150SExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2150S.decompiled.cs:2360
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
export type ChipICND2150SExtendPropertyBaseEncoded = ChipICND2150SExtendPropertyBase;
export interface ChipICND2150SExtendProperty extends ChipICND2150SExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2150SExtendProperty';
}
export type ChipICND2150SExtendPropertyEncoded = ChipICND2150SExtendProperty;
