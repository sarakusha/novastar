import * as t from 'io-ts';
import * as common from '../lib/common';
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2153SExtendPropertyBase: t.Type<
  ChipICND2153SExtendPropertyBase,
  ChipICND2153SExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      ShadowEliminationLevel: common.UInt8, // #457
      ShadowEliminationTime: common.UInt8, // #469
      LowAshUniformity: common.UInt8, // #481
      TheFirstSweepDarkCompensation: common.UInt8, // #493
      TheFirstLineSlantsDarkCompensationTime: common.UInt8, // #507
      LowAshColorCompensation: common.UInt8, // #519
      CrossCouplingToAdjust: common.UInt8, // #533
      CouplingToAdjust: common.UInt8, // #545
      CouplingOptimizationSecondEnhance: common.Bool, // #557
      SlowlyOpening: common.UInt8, // #569
      SlowlyOpeningEnhance: common.Bool, // #581
      KneeVoltage: common.UInt8, // #593
      Gain: common.UInt16, // #605
      PicHorOptimization: common.Bool, // #617
      Current: common.Bool, // #629
      EnableToRemoveBadPoints: common.Bool, // #658
      EnableCouplingToAdjust: common.Bool, // #670
      BeginTime: common.UInt8, // #682
      ScanType, // #694
      RefreshTheNumberOfClusters: common.UInt16, // #718
      InsertFrameMode: common.Bool, // #730
      InsertFrameModeNew: common.UInt8, // #732
      GclkNum: common.UInt16, // #744
      EnergySavingMode: common.UInt8, // #756
      GclkFreqP: common.UInt8, // #782
      GclkFreqM: common.UInt8, // #799
      GclkFreqN: common.UInt8,
    }),
  ],
  'ChipICND2153SExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2153SExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2153S.decompiled.cs:452
 */
export const ChipICND2153SExtendProperty: t.Type<
  ChipICND2153SExtendProperty,
  ChipICND2153SExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2153SExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2153SExtendProperty') }),
  ],
  'ChipICND2153SExtendProperty',
);
export interface ChipICND2153SExtendPropertyBase extends ChipBaseExtendPropey {
  RegValue: number[];
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  LowAshUniformity?: number;
  TheFirstSweepDarkCompensation?: number;
  TheFirstLineSlantsDarkCompensationTime?: number;
  LowAshColorCompensation?: number;
  CrossCouplingToAdjust?: number;
  CouplingToAdjust?: number;
  CouplingOptimizationSecondEnhance?: boolean;
  SlowlyOpening?: number;
  SlowlyOpeningEnhance?: boolean;
  KneeVoltage?: number;
  Gain?: number;
  PicHorOptimization?: boolean;
  Current?: boolean;
  EnableToRemoveBadPoints?: boolean;
  EnableCouplingToAdjust?: boolean;
  BeginTime?: number;
  ScanType?: ScanTypeEnum;
  RefreshTheNumberOfClusters?: number;
  InsertFrameMode?: boolean;
  InsertFrameModeNew?: number;
  GclkNum?: number;
  EnergySavingMode?: number;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
}
export interface ChipICND2153SExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegValue: number[];
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  LowAshUniformity?: number;
  TheFirstSweepDarkCompensation?: number;
  TheFirstLineSlantsDarkCompensationTime?: number;
  LowAshColorCompensation?: number;
  CrossCouplingToAdjust?: number;
  CouplingToAdjust?: number;
  CouplingOptimizationSecondEnhance?: boolean;
  SlowlyOpening?: number;
  SlowlyOpeningEnhance?: boolean;
  KneeVoltage?: number;
  Gain?: number;
  PicHorOptimization?: boolean;
  Current?: boolean;
  EnableToRemoveBadPoints?: boolean;
  EnableCouplingToAdjust?: boolean;
  BeginTime?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  RefreshTheNumberOfClusters?: number;
  InsertFrameMode?: boolean;
  InsertFrameModeNew?: number;
  GclkNum?: number;
  EnergySavingMode?: number;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
}
export interface ChipICND2153SExtendProperty extends ChipICND2153SExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2153SExtendProperty';
}
export interface ChipICND2153SExtendPropertyEncoded extends ChipICND2153SExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2153SExtendProperty';
}
