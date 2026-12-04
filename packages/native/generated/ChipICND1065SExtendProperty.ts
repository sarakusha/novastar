import * as t from 'io-ts';
import * as common from '../lib/common';
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND1065SExtendPropertyBase: t.Type<
  ChipICND1065SExtendPropertyBase,
  ChipICND1065SExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      ShadowEliminationLevel: common.UInt8, // #461
      ShadowEliminationTime: common.UInt8, // #473
      LowAshUniformity: common.UInt8, // #485
      TheFirstSweepDarkCompensation: common.UInt8, // #497
      TheFirstLineSlantsDarkCompensationTime: common.UInt8, // #511
      LowAshColorCompensation: common.UInt8, // #523
      CrossCouplingToAdjust: common.UInt8, // #537
      CouplingToAdjust: common.UInt8, // #549
      CouplingOptimizationSecondEnhance: common.Bool, // #561
      SlowlyOpening: common.UInt8, // #573
      SlowlyOpeningEnhance: common.Bool, // #585
      KneeVoltage: common.UInt8, // #597
      Gain: common.UInt16, // #609
      Current: common.Bool, // #621
      EnableToRemoveBadPoints: common.Bool, // #650
      ShadowBeginEliminationTime: common.UInt8, // #662
      LowGary: common.UInt8, // #674
      EnableCouplingToAdjust: common.Bool, // #697
      BeginTime: common.UInt8, // #709
      ScanType, // #721
      ChangeVer: common.UInt8, // #745
      RefreshTheNumberOfClusters: common.UInt16, // #757
      GclkNum: common.UInt16, // #769
      EnergySavingMode: common.UInt8, // #781
      GclkFreqP: common.UInt8, // #810
      GclkFreqM: common.UInt8, // #827
      GclkFreqN: common.UInt8,
    }),
  ],
  'ChipICND1065SExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND1065SExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND1065S.decompiled.cs:454
 */
export const ChipICND1065SExtendProperty: t.Type<
  ChipICND1065SExtendProperty,
  ChipICND1065SExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND1065SExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND1065SExtendProperty') }),
  ],
  'ChipICND1065SExtendProperty',
);
export interface ChipICND1065SExtendPropertyBase extends ChipBaseExtendPropey {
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
  Current?: boolean;
  EnableToRemoveBadPoints?: boolean;
  ShadowBeginEliminationTime?: number;
  LowGary?: number;
  EnableCouplingToAdjust?: boolean;
  BeginTime?: number;
  ScanType?: ScanTypeEnum;
  ChangeVer?: number;
  RefreshTheNumberOfClusters?: number;
  GclkNum?: number;
  EnergySavingMode?: number;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
}
export interface ChipICND1065SExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
  Current?: boolean;
  EnableToRemoveBadPoints?: boolean;
  ShadowBeginEliminationTime?: number;
  LowGary?: number;
  EnableCouplingToAdjust?: boolean;
  BeginTime?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  ChangeVer?: number;
  RefreshTheNumberOfClusters?: number;
  GclkNum?: number;
  EnergySavingMode?: number;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
}
export interface ChipICND1065SExtendProperty extends ChipICND1065SExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND1065SExtendProperty';
}
export interface ChipICND1065SExtendPropertyEncoded extends ChipICND1065SExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND1065SExtendProperty';
}
