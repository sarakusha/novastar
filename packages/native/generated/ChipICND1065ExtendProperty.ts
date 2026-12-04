import * as t from 'io-ts';
import * as common from '../lib/common';
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND1065ExtendPropertyBase: t.Type<
  ChipICND1065ExtendPropertyBase,
  ChipICND1065ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      ShadowEliminationLevel: common.UInt8, // #56
      ShadowEliminationTime: common.UInt8, // #68
      ShadowBeginEliminationTime: common.UInt8, // #80
      LowGary: common.UInt8, // #82
      TheFirstSweepDarkCompensation: common.UInt8, // #105
      TheFirstLineSlantsDarkCompensationTime: common.UInt8, // #117
      LowAshColorCompensation: common.UInt8, // #129
      CouplingToAdjust: common.UInt8, // #141
      EnableCouplingToAdjust: common.Bool, // #153
      CrossCouplingToAdjust: common.UInt8, // #165
      SlowlyOpening: common.UInt8, // #177
      KneeVoltage: common.UInt8, // #208
      BeginTime: common.UInt8, // #220
      Current: common.Bool, // #232
      Gain: common.UInt16, // #257
      ScanType, // #269
      ChangeVer: common.UInt8, // #293
      LowAshUniformity: common.UInt8, // #305
      RefreshTheNumberOfClusters: common.UInt16, // #339
      GclkNum: common.UInt16, // #358
      EnergySavingMode: common.UInt8, // #370
      EnableToRemoveBadPoints: common.Bool, // #388
      GclkFreqP: common.UInt8, // #404
      GclkFreqM: common.UInt8, // #421
      GclkFreqN: common.UInt8,
    }),
  ],
  'ChipICND1065ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND1065ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND1065.decompiled.cs:51
 */
export const ChipICND1065ExtendProperty: t.Type<
  ChipICND1065ExtendProperty,
  ChipICND1065ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND1065ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND1065ExtendProperty') }),
  ],
  'ChipICND1065ExtendProperty',
);
export interface ChipICND1065ExtendPropertyBase extends ChipBaseExtendPropey {
  RegValue: number[];
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  ShadowBeginEliminationTime?: number;
  LowGary?: number;
  TheFirstSweepDarkCompensation?: number;
  TheFirstLineSlantsDarkCompensationTime?: number;
  LowAshColorCompensation?: number;
  CouplingToAdjust?: number;
  EnableCouplingToAdjust?: boolean;
  CrossCouplingToAdjust?: number;
  SlowlyOpening?: number;
  KneeVoltage?: number;
  BeginTime?: number;
  Current?: boolean;
  Gain?: number;
  ScanType?: ScanTypeEnum;
  ChangeVer?: number;
  LowAshUniformity?: number;
  RefreshTheNumberOfClusters?: number;
  GclkNum?: number;
  EnergySavingMode?: number;
  EnableToRemoveBadPoints?: boolean;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
}
export interface ChipICND1065ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegValue: number[];
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  ShadowBeginEliminationTime?: number;
  LowGary?: number;
  TheFirstSweepDarkCompensation?: number;
  TheFirstLineSlantsDarkCompensationTime?: number;
  LowAshColorCompensation?: number;
  CouplingToAdjust?: number;
  EnableCouplingToAdjust?: boolean;
  CrossCouplingToAdjust?: number;
  SlowlyOpening?: number;
  KneeVoltage?: number;
  BeginTime?: number;
  Current?: boolean;
  Gain?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  ChangeVer?: number;
  LowAshUniformity?: number;
  RefreshTheNumberOfClusters?: number;
  GclkNum?: number;
  EnergySavingMode?: number;
  EnableToRemoveBadPoints?: boolean;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
}
export interface ChipICND1065ExtendProperty extends ChipICND1065ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND1065ExtendProperty';
}
export interface ChipICND1065ExtendPropertyEncoded extends ChipICND1065ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND1065ExtendProperty';
}
