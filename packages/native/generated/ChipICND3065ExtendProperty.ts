import * as t from 'io-ts';
import * as common from '../lib/common';
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND3065ExtendPropertyBase: t.Type<
  ChipICND3065ExtendPropertyBase,
  ChipICND3065ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegLength: common.withDefault(common.Int32, 92), // #4168
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      ShadowEliminationLevel: common.UInt8, // #4172
      ShadowEliminationTime: common.UInt8, // #4184
      TheFirstSweepDarkCompensation: common.UInt8, // #4196
      TheFirstLine: common.UInt8, // #4208
      TheFirstLineSlantsDarkCompensationTuning1: common.UInt8, // #4220
      TheFirstLineSlantsDarkCompensationTuning1En: common.Bool, // #4232
      TheFirstLineSlantsDarkCompensationTime: common.UInt8, // #4244
      TheFirstLineSlantsDarkCompensationTuning2: common.UInt8, // #4256
      TheFirstLineSlantsDarkCompensationTuning2En: common.Bool, // #4268
      LowAshColorCompensation: common.UInt8, // #4280
      EnableCoupling: common.Bool, // #4293
      CouplingToAdjust2: common.UInt8, // #4305
      EnableCouplingToAdjust: common.Bool, // #4317
      VerticalImprove: common.UInt8, // #4329
      GradientoptimizationPro: common.Bool, // #4361
      KneeVoltage: common.UInt8, // #4373
      LowRefershMode: common.UInt8, // #4385
      SlowOpen: common.UInt8, // #4408
      CrossCouplingToAdjust: common.UInt8, // #4459
      LowAdujustEn: common.Bool, // #4471
      Q: common.UInt8, // #4487
      LowAdujust1: common.UInt8, // #4499
      LowAdujust2: common.UInt8, // #4511
      LowAdujust3: common.UInt8, // #4523
      LowAdujust4: common.UInt8, // #4535
      LowAdujust5: common.UInt8, // #4547
      EleAmend: common.UInt8, // #4559
      LowGray: common.UInt8, // #4571
      Gain: common.UInt16, // #4583
      ScanType, // #4595
      LowAshUniformity: common.UInt8, // #4609
      RefreshTheNumberOfClusters: common.UInt16, // #4633
      GclkNumber: common.Int32, // #4645
      DisplayMode: common.UInt8, // #4657
      EnergySavingMode: common.UInt8, // #4669
      EnableToRemoveBadPoints: common.Bool, // #4695
      GclkFreqP: common.UInt8, // #4711
      GclkFreqM: common.UInt8, // #4723
      GclkFreqN: common.UInt8, // #4736
      TestGainEn: common.Bool,
    }),
  ],
  'ChipICND3065ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND3065ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND3065.decompiled.cs:4167
 */
export const ChipICND3065ExtendProperty: t.Type<
  ChipICND3065ExtendProperty,
  ChipICND3065ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND3065ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND3065ExtendProperty') }),
  ],
  'ChipICND3065ExtendProperty',
);
export interface ChipICND3065ExtendPropertyBase extends ChipBaseExtendPropey {
  RegLength: number;
  RegValue: number[];
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  TheFirstSweepDarkCompensation?: number;
  TheFirstLine?: number;
  TheFirstLineSlantsDarkCompensationTuning1?: number;
  TheFirstLineSlantsDarkCompensationTuning1En?: boolean;
  TheFirstLineSlantsDarkCompensationTime?: number;
  TheFirstLineSlantsDarkCompensationTuning2?: number;
  TheFirstLineSlantsDarkCompensationTuning2En?: boolean;
  LowAshColorCompensation?: number;
  EnableCoupling?: boolean;
  CouplingToAdjust2?: number;
  EnableCouplingToAdjust?: boolean;
  VerticalImprove?: number;
  GradientoptimizationPro?: boolean;
  KneeVoltage?: number;
  LowRefershMode?: number;
  SlowOpen?: number;
  CrossCouplingToAdjust?: number;
  LowAdujustEn?: boolean;
  Q?: number;
  LowAdujust1?: number;
  LowAdujust2?: number;
  LowAdujust3?: number;
  LowAdujust4?: number;
  LowAdujust5?: number;
  EleAmend?: number;
  LowGray?: number;
  Gain?: number;
  ScanType?: ScanTypeEnum;
  LowAshUniformity?: number;
  RefreshTheNumberOfClusters?: number;
  GclkNumber?: number;
  DisplayMode?: number;
  EnergySavingMode?: number;
  EnableToRemoveBadPoints?: boolean;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  TestGainEn?: boolean;
}
export interface ChipICND3065ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegLength: number;
  RegValue: number[];
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  TheFirstSweepDarkCompensation?: number;
  TheFirstLine?: number;
  TheFirstLineSlantsDarkCompensationTuning1?: number;
  TheFirstLineSlantsDarkCompensationTuning1En?: boolean;
  TheFirstLineSlantsDarkCompensationTime?: number;
  TheFirstLineSlantsDarkCompensationTuning2?: number;
  TheFirstLineSlantsDarkCompensationTuning2En?: boolean;
  LowAshColorCompensation?: number;
  EnableCoupling?: boolean;
  CouplingToAdjust2?: number;
  EnableCouplingToAdjust?: boolean;
  VerticalImprove?: number;
  GradientoptimizationPro?: boolean;
  KneeVoltage?: number;
  LowRefershMode?: number;
  SlowOpen?: number;
  CrossCouplingToAdjust?: number;
  LowAdujustEn?: boolean;
  Q?: number;
  LowAdujust1?: number;
  LowAdujust2?: number;
  LowAdujust3?: number;
  LowAdujust4?: number;
  LowAdujust5?: number;
  EleAmend?: number;
  LowGray?: number;
  Gain?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  LowAshUniformity?: number;
  RefreshTheNumberOfClusters?: number;
  GclkNumber?: number;
  DisplayMode?: number;
  EnergySavingMode?: number;
  EnableToRemoveBadPoints?: boolean;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  TestGainEn?: boolean;
}
export interface ChipICND3065ExtendProperty extends ChipICND3065ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND3065ExtendProperty';
}
export interface ChipICND3065ExtendPropertyEncoded extends ChipICND3065ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND3065ExtendProperty';
}
