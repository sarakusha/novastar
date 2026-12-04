import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipRT5967ExtendPropertyBase: t.Type<
  ChipRT5967ExtendPropertyBase,
  ChipRT5967ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_5, // #47
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      BlankingGrade: common.UInt8, // #51
      BlankEnhance: common.Bool, // #63
      DarkBlockEn: common.Bool, // #75
      DarkBlockGrade: common.UInt8, // #87
      PreliminarySolutionGrade: common.UInt8, // #99
      LightBlockEn: common.Bool, // #111
      LightBlockGrade: common.UInt8, // #123
      DecouplingIntensity: common.UInt8, // #135
      CompensationMode: common.UInt8, // #158
      CompensationGrade: common.UInt8, // #179
      OptimizationGradient: common.Bool, // #191
      GrayCut: common.UInt8, // #203
      LowGrayHighRef: common.UInt8, // #215
      AutoEnergySave: common.Bool, // #236
      EnergySaveGrade: common.UInt8, // #248
      ScreenDarkEnergySave: common.Bool, // #260
      BestEnergySave: common.Bool, // #272
      OpenTestGrade: common.UInt8, // #284
      MoveingGrade: common.UInt8, // #296
      ShortTestGrade: common.UInt8, // #317
      BadPointMode: common.UInt8, // #329
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipRT5967ExtendPropertyBase',
);
/**
 * Codec for {@link ChipRT5967ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipRT5967.decompiled.cs:46
 */
export const ChipRT5967ExtendProperty: t.Type<
  ChipRT5967ExtendProperty,
  ChipRT5967ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipRT5967ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipRT5967ExtendProperty') }),
  ],
  'ChipRT5967ExtendProperty',
);
export interface ChipRT5967ExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  BlankingGrade?: number;
  BlankEnhance?: boolean;
  DarkBlockEn?: boolean;
  DarkBlockGrade?: number;
  PreliminarySolutionGrade?: number;
  LightBlockEn?: boolean;
  LightBlockGrade?: number;
  DecouplingIntensity?: number;
  CompensationMode?: number;
  CompensationGrade?: number;
  OptimizationGradient?: boolean;
  GrayCut?: number;
  LowGrayHighRef?: number;
  AutoEnergySave?: boolean;
  EnergySaveGrade?: number;
  ScreenDarkEnergySave?: boolean;
  BestEnergySave?: boolean;
  OpenTestGrade?: number;
  MoveingGrade?: number;
  ShortTestGrade?: number;
  BadPointMode?: number;
  CurrentGain?: number;
}
export interface ChipRT5967ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RegisterArray: number[];
  BlankingGrade?: number;
  BlankEnhance?: boolean;
  DarkBlockEn?: boolean;
  DarkBlockGrade?: number;
  PreliminarySolutionGrade?: number;
  LightBlockEn?: boolean;
  LightBlockGrade?: number;
  DecouplingIntensity?: number;
  CompensationMode?: number;
  CompensationGrade?: number;
  OptimizationGradient?: boolean;
  GrayCut?: number;
  LowGrayHighRef?: number;
  AutoEnergySave?: boolean;
  EnergySaveGrade?: number;
  ScreenDarkEnergySave?: boolean;
  BestEnergySave?: boolean;
  OpenTestGrade?: number;
  MoveingGrade?: number;
  ShortTestGrade?: number;
  BadPointMode?: number;
  CurrentGain?: number;
}
export interface ChipRT5967ExtendProperty extends ChipRT5967ExtendPropertyBase {
  '@_xsi:type'?: 'ChipRT5967ExtendProperty';
}
export interface ChipRT5967ExtendPropertyEncoded extends ChipRT5967ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipRT5967ExtendProperty';
}
