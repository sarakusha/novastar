import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
export const ChipICND2168ExtendPropertyBase = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2168.decompiled.cs:239
 */
export const ChipICND2168ExtendProperty = t.intersection(
  [
    ChipICND2168ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2168ExtendProperty') }),
  ],
  'ChipICND2168ExtendProperty',
);
export interface ChipICND2168ExtendProperty extends t.TypeOf<typeof ChipICND2168ExtendProperty> {
  ScanType?: ScanTypeEnum;
}
