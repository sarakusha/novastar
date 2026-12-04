import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipICN2260miniExtendPropertyBase: t.Type<
  ChipICN2260miniExtendPropertyBase,
  ChipICN2260miniExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_238, // #3446
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'), // #3448
      FirstRegArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #3452
      LowGrayHomogeneity: common.UInt8, // #3454
      LowGrayCorrectionOpen: common.UInt8, // #3466
      LowGrayCorrectionMode: common.UInt8, // #3478
      BlankingLevR: common.UInt8, // #3490
      BlankingLevG: common.UInt8, // #3502
      BlankingLevB: common.UInt8, // #3514
      BlankingLev2R: common.UInt8, // #3526
      BlankingLev2G: common.UInt8, // #3538
      BlankingLev2B: common.UInt8, // #3550
      LowGrayWideR: common.UInt8, // #3562
      LowGrayWideG: common.UInt8, // #3575
      LowGrayWideB: common.UInt8, // #3588
      LowGrayOptimizeR: common.UInt8, // #3601
      LowGrayOptimizeG: common.UInt8, // #3613
      LowGrayOptimizeB: common.UInt8, // #3625
      LowGrayLev: common.UInt8, // #3637
      LowGrayLevR: common.UInt8, // #3649
      LowGrayLevG: common.UInt8, // #3674
      LowGrayLevB: common.UInt8, // #3699
      FirstLineDarkCompensationMode: common.UInt8, // #3724
      FirstLineDarkCompensationR: common.UInt8, // #3736
      FirstLineDarkCompensationG: common.UInt8, // #3759
      FirstLineDarkCompensationB: common.UInt8, // #3782
      FirstLineDarkCompensationTimeR: common.UInt8, // #3805
      FirstLineDarkCompensationTimeG: common.UInt8, // #3817
      FirstLineDarkCompensationTimeB: common.UInt8, // #3829
      CouplingOptimizationMAX: common.UInt8, // #3841
      CouplingOptimizationR: common.UInt8, // #3843
      CouplingOptimizationG: common.UInt8, // #3855
      CouplingOptimizationB: common.UInt8, // #3867
      CouplingOptimizationENR: common.Bool, // #3879
      CouplingOptimizationENG: common.Bool, // #3891
      CouplingOptimizationENB: common.Bool, // #3903
      CouplingOptimizationTimeR: common.UInt8, // #3915
      CouplingOptimizationTimeG: common.UInt8, // #3927
      CouplingOptimizationTimeB: common.UInt8, // #3939
      LineBlankLevel: common.UInt8, // #3951
      BlackEconmic: common.Bool, // #3963
      SleepMode: common.Bool, // #3976
      IREFR: common.UInt8, // #3990
      LgainR: common.UInt8, // #4002
      Color_adjR: common.UInt8, // #4014
      IREFG: common.UInt8, // #4026
      LgainG: common.UInt8, // #4038
      Color_adjG: common.UInt8, // #4050
      IREFB: common.UInt8, // #4062
      LgainB: common.UInt8, // #4074
      Color_adjB: common.UInt8, // #4086
      RemoveBadEn: common.Bool, // #4098
      LevelTenR: common.UInt8, // #4112
      LevelTenG: common.UInt8, // #4124
      LevelTenB: common.UInt8, // #4136
      FreamIntervalEn: common.Bool, // #4148
      FreamInterval: common.UInt8, // #4160
      Agent: common.UInt8, // #4172
      LowGary: common.UInt8, // #4184
      Line_len: common.UInt8, // #4196
      Line_len2: common.UInt8, // #4208
      ScanNumIC1: common.UInt8, // #4220
      ScanNumIC2: common.UInt8, // #4232
      ExtendMode: common.Bool,
    }),
  ],
  'ChipICN2260miniExtendPropertyBase',
);
/**
 * Codec for {@link ChipICN2260miniExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICDD2260mini.decompiled.cs:3443
 */
export const ChipICN2260miniExtendProperty: t.Type<
  ChipICN2260miniExtendProperty,
  ChipICN2260miniExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICN2260miniExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICN2260miniExtendProperty') }),
  ],
  'ChipICN2260miniExtendProperty',
);
export interface ChipICN2260miniExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  FirstRegArray: number[];
  FirstRegValue?: number;
  LowGrayHomogeneity?: number;
  LowGrayCorrectionOpen?: number;
  LowGrayCorrectionMode?: number;
  BlankingLevR?: number;
  BlankingLevG?: number;
  BlankingLevB?: number;
  BlankingLev2R?: number;
  BlankingLev2G?: number;
  BlankingLev2B?: number;
  LowGrayWideR?: number;
  LowGrayWideG?: number;
  LowGrayWideB?: number;
  LowGrayOptimizeR?: number;
  LowGrayOptimizeG?: number;
  LowGrayOptimizeB?: number;
  LowGrayLev?: number;
  LowGrayLevR?: number;
  LowGrayLevG?: number;
  LowGrayLevB?: number;
  FirstLineDarkCompensationMode?: number;
  FirstLineDarkCompensationR?: number;
  FirstLineDarkCompensationG?: number;
  FirstLineDarkCompensationB?: number;
  FirstLineDarkCompensationTimeR?: number;
  FirstLineDarkCompensationTimeG?: number;
  FirstLineDarkCompensationTimeB?: number;
  CouplingOptimizationMAX?: number;
  CouplingOptimizationR?: number;
  CouplingOptimizationG?: number;
  CouplingOptimizationB?: number;
  CouplingOptimizationENR?: boolean;
  CouplingOptimizationENG?: boolean;
  CouplingOptimizationENB?: boolean;
  CouplingOptimizationTimeR?: number;
  CouplingOptimizationTimeG?: number;
  CouplingOptimizationTimeB?: number;
  LineBlankLevel?: number;
  BlackEconmic?: boolean;
  SleepMode?: boolean;
  IREFR?: number;
  LgainR?: number;
  Color_adjR?: number;
  IREFG?: number;
  LgainG?: number;
  Color_adjG?: number;
  IREFB?: number;
  LgainB?: number;
  Color_adjB?: number;
  RemoveBadEn?: boolean;
  LevelTenR?: number;
  LevelTenG?: number;
  LevelTenB?: number;
  FreamIntervalEn?: boolean;
  FreamInterval?: number;
  Agent?: number;
  LowGary?: number;
  Line_len?: number;
  Line_len2?: number;
  ScanNumIC1?: number;
  ScanNumIC2?: number;
  ExtendMode?: boolean;
}
export type ChipICN2260miniExtendPropertyBaseEncoded = ChipICN2260miniExtendPropertyBase;
export interface ChipICN2260miniExtendProperty extends ChipICN2260miniExtendPropertyBase {
  '@_xsi:type'?: 'ChipICN2260miniExtendProperty';
}
export type ChipICN2260miniExtendPropertyEncoded = ChipICN2260miniExtendProperty;
