import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
export const ChipICND1065LExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegLength: common.Int32_48, // #169
      BadPointRegLength: common.Int32_8, // #171
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #173
      BadPointRegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      ShadowEliminationLevel: common.UInt8, // #177
      ShadowEliminationTime: common.UInt8, // #189
      LowAshUniformity: common.Bool, // #201
      TheFirstSweepDarkCompensationEn: common.Bool, // #213
      TheFirstSweepDarkCompensation: common.UInt8, // #225
      TheFirstLineSlantsDarkCompensationTime: common.UInt8, // #237
      LowAshColorCompensation: common.UInt8, // #249
      CouplingOptimization: common.Bool, // #263
      CouplingOptimizationFirst: common.UInt8, // #275
      EnableCouplingToAdjust: common.Bool, // #287
      CouplingOptimizationSecond: common.UInt8, // #299
      SlowlyOpening: common.UInt8, // #311
      KneeVoltage: common.UInt8, // #323
      BadPixelGain: common.UInt16, // #335
      BadPointEnable_1: common.UInt8, // #347
      BadPointEnable_2: common.UInt8, // #359
      Gain: common.UInt16, // #371
      Current: common.Bool, // #383
      EnableToRemoveBadPoints: common.Bool, // #406
      BeginTime: common.UInt8, // #418
      ScanType, // #430
      RefreshTheNumberOfClusters: common.UInt16, // #454
      InsertFrameMode: common.Bool, // #466
      GclkNum: common.UInt16, // #478
      EnergySavingMode: common.UInt8, // #490
      CouplingOptimizationEnModel: common.UInt8, // #513
      GclkPLL: common.UInt8, // #539
      GclkFreqP: common.UInt8, // #551
      GclkFreqM: common.UInt8,
    }),
  ],
  'ChipICND1065LExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND1065LExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND1065L.decompiled.cs:166
 */
export const ChipICND1065LExtendProperty = t.intersection(
  [
    ChipICND1065LExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND1065LExtendProperty') }),
  ],
  'ChipICND1065LExtendProperty',
);
export interface ChipICND1065LExtendProperty extends t.TypeOf<typeof ChipICND1065LExtendProperty> {
  ScanType?: ScanTypeEnum;
}
