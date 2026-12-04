import * as t from 'io-ts';
import * as common from '../lib/common';
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2168ExtendPropertyBase: t.Type<
  ChipICND2168ExtendPropertyBase,
  ChipICND2168ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegLength: common.Int32_48, // #242
      RegBadPointLength: common.Int32_7, // #244
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #246
      RegBadPoint: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      BlankingGrade: common.UInt8, // #270
      BlankingTime: common.UInt8, // #282
      LowGrayOptimization: common.UInt8, // #294
      TheFirstDarkCompensation: common.UInt8, // #306
      TheFirstLineDarkCompensationAdjust: common.UInt8, // #319
      TheFirstLineDarkCompensationTime: common.UInt8, // #331
      TheFirstLineDarkEnhanceOneEnabled: common.Bool, // #343
      TheFirstLineDarkEnhanceOne: common.UInt8, // #355
      TheFirstLineDarkEnhanceEnabledTwo: common.Bool, // #367
      TheFirstLineDarkEnhanceTwo: common.UInt8, // #379
      TheFirstLineDarkEnhanceTwoAdjust: common.UInt8, // #392
      LowGrayColorCompensation: common.UInt8, // #404
      CouplingEnhance: common.Bool, // #417
      CouplingOptimizationOne: common.UInt8, // #429
      CouplingOptimizationTwoEnabled: common.Bool, // #441
      CouplingOptimizationTwo: common.UInt8, // #453
      CouplingOptimizationTowAdjustEnabled: common.Bool, // #465
      CouplingOptimizationTwoAdjust: common.UInt8, // #477
      SlowSpeedOpen: common.UInt8, // #489
      InflectionPointVoltage: common.UInt8, // #501
      GridentOptimization: common.Bool, // #513
      Gain: common.UInt16, // #525
      CurrentVerifiCationMode: common.Bool, // #537
      BlackScreenEnergyConservation: common.UInt8, // #552
      ScanType, // #578
      RefreshTheNumberOfClusters: common.UInt16, // #602
      GclkNumber: common.Int32, // #614
      GclkFreqP: common.UInt8, // #626
      GclkFreqM: common.UInt8, // #638
      GclkFreqN: common.UInt8,
    }),
  ],
  'ChipICND2168ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2168ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2168.decompiled.cs:241
 */
export const ChipICND2168ExtendProperty: t.Type<
  ChipICND2168ExtendProperty,
  ChipICND2168ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2168ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2168ExtendProperty') }),
  ],
  'ChipICND2168ExtendProperty',
);
export interface ChipICND2168ExtendPropertyBase extends ChipBaseExtendPropey {
  RegLength: number;
  RegBadPointLength: number;
  RegValue: number[];
  RegBadPoint: number[];
  BlankingGrade?: number;
  BlankingTime?: number;
  LowGrayOptimization?: number;
  TheFirstDarkCompensation?: number;
  TheFirstLineDarkCompensationAdjust?: number;
  TheFirstLineDarkCompensationTime?: number;
  TheFirstLineDarkEnhanceOneEnabled?: boolean;
  TheFirstLineDarkEnhanceOne?: number;
  TheFirstLineDarkEnhanceEnabledTwo?: boolean;
  TheFirstLineDarkEnhanceTwo?: number;
  TheFirstLineDarkEnhanceTwoAdjust?: number;
  LowGrayColorCompensation?: number;
  CouplingEnhance?: boolean;
  CouplingOptimizationOne?: number;
  CouplingOptimizationTwoEnabled?: boolean;
  CouplingOptimizationTwo?: number;
  CouplingOptimizationTowAdjustEnabled?: boolean;
  CouplingOptimizationTwoAdjust?: number;
  SlowSpeedOpen?: number;
  InflectionPointVoltage?: number;
  GridentOptimization?: boolean;
  Gain?: number;
  CurrentVerifiCationMode?: boolean;
  BlackScreenEnergyConservation?: number;
  ScanType?: ScanTypeEnum;
  RefreshTheNumberOfClusters?: number;
  GclkNumber?: number;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
}
export interface ChipICND2168ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegLength: number;
  RegBadPointLength: number;
  RegValue: number[];
  RegBadPoint: number[];
  BlankingGrade?: number;
  BlankingTime?: number;
  LowGrayOptimization?: number;
  TheFirstDarkCompensation?: number;
  TheFirstLineDarkCompensationAdjust?: number;
  TheFirstLineDarkCompensationTime?: number;
  TheFirstLineDarkEnhanceOneEnabled?: boolean;
  TheFirstLineDarkEnhanceOne?: number;
  TheFirstLineDarkEnhanceEnabledTwo?: boolean;
  TheFirstLineDarkEnhanceTwo?: number;
  TheFirstLineDarkEnhanceTwoAdjust?: number;
  LowGrayColorCompensation?: number;
  CouplingEnhance?: boolean;
  CouplingOptimizationOne?: number;
  CouplingOptimizationTwoEnabled?: boolean;
  CouplingOptimizationTwo?: number;
  CouplingOptimizationTowAdjustEnabled?: boolean;
  CouplingOptimizationTwoAdjust?: number;
  SlowSpeedOpen?: number;
  InflectionPointVoltage?: number;
  GridentOptimization?: boolean;
  Gain?: number;
  CurrentVerifiCationMode?: boolean;
  BlackScreenEnergyConservation?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  RefreshTheNumberOfClusters?: number;
  GclkNumber?: number;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
}
export interface ChipICND2168ExtendProperty extends ChipICND2168ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2168ExtendProperty';
}
export interface ChipICND2168ExtendPropertyEncoded extends ChipICND2168ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2168ExtendProperty';
}
