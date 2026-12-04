import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
export const ChipICND1065SExtendPropertyBase = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND1065S.decompiled.cs:452
 */
export const ChipICND1065SExtendProperty = t.intersection(
  [
    ChipICND1065SExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND1065SExtendProperty') }),
  ],
  'ChipICND1065SExtendProperty',
);
export interface ChipICND1065SExtendProperty extends t.TypeOf<typeof ChipICND1065SExtendProperty> {
  ScanType?: ScanTypeEnum;
}
