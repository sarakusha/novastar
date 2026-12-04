import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5756ExtendPropertyBase: t.Type<
  ChipMBI5756ExtendPropertyBase,
  ChipMBI5756ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENTH: common.Int32_16, // #48
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #46
      ChipLibVersion: common.UInt8, // #50
      LowAshUniformityImproved: common.UInt8, // #52
      HighContrastCompensation: common.Int32, // #65
      CurrentGain: common.UInt8, // #112
      DarkBlockCompensationEn: common.Bool, // #124
      DarkBlockCompensation1: common.UInt8, // #136
      DarkBlockCompensation2: common.UInt8, // #148
      DarkBlockCompensation3: common.UInt8, // #160
      ColorCompensationEn: common.Bool, // #172
      Scan1stBrightnessCompensation: common.UInt8, // #184
      LowGrayCompensation1: common.UInt8, // #196
      LowGrayCompensation2: common.UInt8, // #208
      CrosshatchEliminationLevel: common.UInt8, // #220
      DarknessEliminationLevel: common.UInt8, // #232
      DataReset: common.Bool, // #244
      LowGrayBrightnessCompensationMode: common.UInt8, // #256
      ExtraGclkMode: common.UInt8, // #269
      LowGrayCompensation1En: common.Bool, // #281
      LowGrayCompensation2En: common.Bool, // #293
      CompensationAbility: common.UInt8, // #305
      LowAshUniformityImprovedShadow: common.UInt8, // #317
      LowAshUniformityImprovedStrength: common.UInt8, // #329
      LowAshUniformityImprovedTransition: common.UInt8, // #341
      AdvancedLowGrayBrightnessCompensationMode: common.UInt8, // #353
      LowGrayBrightnessCompensation: common.UInt8, // #365
      AdvancedLowGrayBrightnessCompensation1: common.UInt8, // #377
      AdvancedLowGrayBrightnessCompensation2: common.UInt8, // #389
      AdvancedLowGrayBrightnessCompensation3: common.UInt8,
    }),
  ],
  'ChipMBI5756ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5756ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5756.decompiled.cs:43
 */
export const ChipMBI5756ExtendProperty: t.Type<
  ChipMBI5756ExtendProperty,
  ChipMBI5756ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5756ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5756ExtendProperty') }),
  ],
  'ChipMBI5756ExtendProperty',
);
export interface ChipMBI5756ExtendPropertyBase extends ChipBaseExtendPropey {
  REGLENTH: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RegValue: number[];
  LowAshUniformityImproved?: number;
  HighContrastCompensation?: number;
  CurrentGain?: number;
  DarkBlockCompensationEn?: boolean;
  DarkBlockCompensation1?: number;
  DarkBlockCompensation2?: number;
  DarkBlockCompensation3?: number;
  ColorCompensationEn?: boolean;
  Scan1stBrightnessCompensation?: number;
  LowGrayCompensation1?: number;
  LowGrayCompensation2?: number;
  CrosshatchEliminationLevel?: number;
  DarknessEliminationLevel?: number;
  DataReset?: boolean;
  LowGrayBrightnessCompensationMode?: number;
  ExtraGclkMode?: number;
  LowGrayCompensation1En?: boolean;
  LowGrayCompensation2En?: boolean;
  CompensationAbility?: number;
  LowAshUniformityImprovedShadow?: number;
  LowAshUniformityImprovedStrength?: number;
  LowAshUniformityImprovedTransition?: number;
  AdvancedLowGrayBrightnessCompensationMode?: number;
  LowGrayBrightnessCompensation?: number;
  AdvancedLowGrayBrightnessCompensation1?: number;
  AdvancedLowGrayBrightnessCompensation2?: number;
  AdvancedLowGrayBrightnessCompensation3?: number;
}
export interface ChipMBI5756ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REGLENTH: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RegValue: number[];
  LowAshUniformityImproved?: number;
  HighContrastCompensation?: number;
  CurrentGain?: number;
  DarkBlockCompensationEn?: boolean;
  DarkBlockCompensation1?: number;
  DarkBlockCompensation2?: number;
  DarkBlockCompensation3?: number;
  ColorCompensationEn?: boolean;
  Scan1stBrightnessCompensation?: number;
  LowGrayCompensation1?: number;
  LowGrayCompensation2?: number;
  CrosshatchEliminationLevel?: number;
  DarknessEliminationLevel?: number;
  DataReset?: boolean;
  LowGrayBrightnessCompensationMode?: number;
  ExtraGclkMode?: number;
  LowGrayCompensation1En?: boolean;
  LowGrayCompensation2En?: boolean;
  CompensationAbility?: number;
  LowAshUniformityImprovedShadow?: number;
  LowAshUniformityImprovedStrength?: number;
  LowAshUniformityImprovedTransition?: number;
  AdvancedLowGrayBrightnessCompensationMode?: number;
  LowGrayBrightnessCompensation?: number;
  AdvancedLowGrayBrightnessCompensation1?: number;
  AdvancedLowGrayBrightnessCompensation2?: number;
  AdvancedLowGrayBrightnessCompensation3?: number;
}
export interface ChipMBI5756ExtendProperty extends ChipMBI5756ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5756ExtendProperty';
}
export interface ChipMBI5756ExtendPropertyEncoded extends ChipMBI5756ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5756ExtendProperty';
}
