import * as t from 'io-ts';
import * as common from '../lib/common';
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND1068ExtendPropertyBase: t.Type<
  ChipICND1068ExtendPropertyBase,
  ChipICND1068ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegLength: common.Int32_48, // #130
      RegBadPointLength: common.Int32_12, // #132
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #134
      RegBadPoint: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      BlankingGrade: common.UInt8, // #150
      BlankingTime: common.UInt8, // #162
      TheFirstDarkCompensation: common.UInt8, // #174
      TheFirstLineDarkCompensationTime: common.UInt8, // #187
      LowGrayColorCompensation: common.UInt8, // #199
      CouplingOptimizationMode: common.UInt8, // #212
      CouplingOptimizationOne: common.UInt8, // #225
      CouplingOptimizationTwoEnabled: common.Bool, // #237
      CouplingOptimization2_1: common.UInt8, // #249
      CouplingOptimization2_2: common.UInt8, // #261
      SlowSpeedOpen: common.UInt8, // #273
      InflectionPointVoltage: common.UInt8, // #285
      Gain: common.UInt16, // #297
      CurrentVerifiCationMode: common.Bool, // #309
      BlackScreenEnergyConservation: common.UInt8, // #324
      ScanType, // #350
      RefreshTheNumberOfClusters: common.UInt16, // #374
      GclkNumber: common.Int32, // #386
      GclkFreqP: common.UInt8, // #398
      GclkFreqM: common.UInt8, // #410
      GclkFreqN: common.UInt8, // #422
      LowGrayRefHighModeEn: common.UInt8,
    }),
  ],
  'ChipICND1068ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND1068ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND1068.decompiled.cs:127
 */
export const ChipICND1068ExtendProperty: t.Type<
  ChipICND1068ExtendProperty,
  ChipICND1068ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND1068ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND1068ExtendProperty') }),
  ],
  'ChipICND1068ExtendProperty',
);
export interface ChipICND1068ExtendPropertyBase extends ChipBaseExtendPropey {
  RegLength: number;
  RegBadPointLength: number;
  RegValue: number[];
  RegBadPoint: number[];
  BlankingGrade?: number;
  BlankingTime?: number;
  TheFirstDarkCompensation?: number;
  TheFirstLineDarkCompensationTime?: number;
  LowGrayColorCompensation?: number;
  CouplingOptimizationMode?: number;
  CouplingOptimizationOne?: number;
  CouplingOptimizationTwoEnabled?: boolean;
  CouplingOptimization2_1?: number;
  CouplingOptimization2_2?: number;
  SlowSpeedOpen?: number;
  InflectionPointVoltage?: number;
  Gain?: number;
  CurrentVerifiCationMode?: boolean;
  BlackScreenEnergyConservation?: number;
  ScanType?: ScanTypeEnum;
  RefreshTheNumberOfClusters?: number;
  GclkNumber?: number;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  LowGrayRefHighModeEn?: number;
}
export interface ChipICND1068ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegLength: number;
  RegBadPointLength: number;
  RegValue: number[];
  RegBadPoint: number[];
  BlankingGrade?: number;
  BlankingTime?: number;
  TheFirstDarkCompensation?: number;
  TheFirstLineDarkCompensationTime?: number;
  LowGrayColorCompensation?: number;
  CouplingOptimizationMode?: number;
  CouplingOptimizationOne?: number;
  CouplingOptimizationTwoEnabled?: boolean;
  CouplingOptimization2_1?: number;
  CouplingOptimization2_2?: number;
  SlowSpeedOpen?: number;
  InflectionPointVoltage?: number;
  Gain?: number;
  CurrentVerifiCationMode?: boolean;
  BlackScreenEnergyConservation?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  RefreshTheNumberOfClusters?: number;
  GclkNumber?: number;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  LowGrayRefHighModeEn?: number;
}
export interface ChipICND1068ExtendProperty extends ChipICND1068ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND1068ExtendProperty';
}
export interface ChipICND1068ExtendPropertyEncoded extends ChipICND1068ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND1068ExtendProperty';
}
