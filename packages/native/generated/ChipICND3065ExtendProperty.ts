import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
export const ChipICND3065ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegLength: common.withDefault(common.Int32, 92), // #4169
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      ShadowEliminationLevel: common.UInt8, // #4173
      ShadowEliminationTime: common.UInt8, // #4185
      TheFirstSweepDarkCompensation: common.UInt8, // #4197
      TheFirstLine: common.UInt8, // #4209
      TheFirstLineSlantsDarkCompensationTuning1: common.UInt8, // #4221
      TheFirstLineSlantsDarkCompensationTuning1En: common.Bool, // #4233
      TheFirstLineSlantsDarkCompensationTime: common.UInt8, // #4245
      TheFirstLineSlantsDarkCompensationTuning2: common.UInt8, // #4257
      TheFirstLineSlantsDarkCompensationTuning2En: common.Bool, // #4269
      LowAshColorCompensation: common.UInt8, // #4281
      EnableCoupling: common.Bool, // #4294
      CouplingToAdjust2: common.UInt8, // #4306
      EnableCouplingToAdjust: common.Bool, // #4318
      VerticalImprove: common.UInt8, // #4330
      GradientoptimizationPro: common.Bool, // #4362
      KneeVoltage: common.UInt8, // #4374
      LowRefershMode: common.UInt8, // #4386
      SlowOpen: common.UInt8, // #4409
      CrossCouplingToAdjust: common.UInt8, // #4460
      LowAdujustEn: common.Bool, // #4472
      Q: common.UInt8, // #4488
      LowAdujust1: common.UInt8, // #4500
      LowAdujust2: common.UInt8, // #4512
      LowAdujust3: common.UInt8, // #4524
      LowAdujust4: common.UInt8, // #4536
      LowAdujust5: common.UInt8, // #4548
      EleAmend: common.UInt8, // #4560
      LowGray: common.UInt8, // #4572
      Gain: common.UInt16, // #4584
      ScanType, // #4596
      LowAshUniformity: common.UInt8, // #4610
      RefreshTheNumberOfClusters: common.UInt16, // #4634
      GclkNumber: common.Int32, // #4646
      DisplayMode: common.UInt8, // #4658
      EnergySavingMode: common.UInt8, // #4670
      EnableToRemoveBadPoints: common.Bool, // #4696
      GclkFreqP: common.UInt8, // #4712
      GclkFreqM: common.UInt8, // #4724
      GclkFreqN: common.UInt8, // #4737
      TestGainEn: common.Bool,
    }),
  ],
  'ChipICND3065ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND3065ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND3065.decompiled.cs:4166
 */
export const ChipICND3065ExtendProperty = t.intersection(
  [
    ChipICND3065ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND3065ExtendProperty') }),
  ],
  'ChipICND3065ExtendProperty',
);
export interface ChipICND3065ExtendProperty extends t.TypeOf<typeof ChipICND3065ExtendProperty> {
  ScanType?: ScanTypeEnum;
}
