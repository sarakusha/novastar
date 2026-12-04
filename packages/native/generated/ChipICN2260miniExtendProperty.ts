import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICN2260miniExtendPropertyBase: t.Type<
  ChipICN2260miniExtendPropertyBase,
  ChipICN2260miniExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_238, // #3452
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'), // #3454
      FirstRegArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #3458
      LowGrayHomogeneity: common.UInt8, // #3460
      LowGrayCorrectionOpen: common.UInt8, // #3472
      LowGrayCorrectionMode: common.UInt8, // #3484
      BlankingLevR: common.UInt8, // #3496
      BlankingLevG: common.UInt8, // #3508
      BlankingLevB: common.UInt8, // #3520
      BlankingLev2R: common.UInt8, // #3532
      BlankingLev2G: common.UInt8, // #3544
      BlankingLev2B: common.UInt8, // #3556
      LowGrayWideR: common.UInt8, // #3568
      LowGrayWideG: common.UInt8, // #3581
      LowGrayWideB: common.UInt8, // #3594
      LowGrayOptimizeR: common.UInt8, // #3607
      LowGrayOptimizeG: common.UInt8, // #3619
      LowGrayOptimizeB: common.UInt8, // #3631
      LowGrayLev: common.UInt8, // #3643
      LowGrayLevR: common.UInt8, // #3655
      LowGrayLevG: common.UInt8, // #3680
      LowGrayLevB: common.UInt8, // #3705
      FirstLineDarkCompensationMode: common.UInt8, // #3730
      FirstLineDarkCompensationR: common.UInt8, // #3742
      FirstLineDarkCompensationG: common.UInt8, // #3765
      FirstLineDarkCompensationB: common.UInt8, // #3788
      FirstLineDarkCompensationTimeR: common.UInt8, // #3811
      FirstLineDarkCompensationTimeG: common.UInt8, // #3823
      FirstLineDarkCompensationTimeB: common.UInt8, // #3835
      CouplingOptimizationMAX: common.UInt8, // #3847
      CouplingOptimizationR: common.UInt8, // #3849
      CouplingOptimizationG: common.UInt8, // #3861
      CouplingOptimizationB: common.UInt8, // #3873
      CouplingOptimizationENR: common.Bool, // #3885
      CouplingOptimizationENG: common.Bool, // #3897
      CouplingOptimizationENB: common.Bool, // #3909
      CouplingOptimizationTimeR: common.UInt8, // #3921
      CouplingOptimizationTimeG: common.UInt8, // #3933
      CouplingOptimizationTimeB: common.UInt8, // #3945
      LineBlankLevel: common.UInt8, // #3957
      BlackEconmic: common.Bool, // #3969
      SleepMode: common.Bool, // #3982
      IREFR: common.UInt8, // #3996
      LgainR: common.UInt8, // #4008
      Color_adjR: common.UInt8, // #4020
      IREFG: common.UInt8, // #4032
      LgainG: common.UInt8, // #4044
      Color_adjG: common.UInt8, // #4056
      IREFB: common.UInt8, // #4068
      LgainB: common.UInt8, // #4080
      Color_adjB: common.UInt8, // #4092
      RemoveBadEn: common.Bool, // #4104
      LevelTenR: common.UInt8, // #4118
      LevelTenG: common.UInt8, // #4130
      LevelTenB: common.UInt8, // #4142
      FreamIntervalEn: common.Bool, // #4154
      FreamInterval: common.UInt8, // #4166
      Agent: common.UInt8, // #4178
      LowGary: common.UInt8, // #4190
      Line_len: common.UInt8, // #4202
      Line_len2: common.UInt8, // #4214
      ScanNumIC1: common.UInt8, // #4226
      ScanNumIC2: common.UInt8, // #4238
      ExtendMode: common.Bool,
    }),
  ],
  'ChipICN2260miniExtendPropertyBase',
);
/**
 * Codec for {@link ChipICN2260miniExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICDD2260mini.decompiled.cs:3451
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
export interface ChipICN2260miniExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipICN2260miniExtendProperty extends ChipICN2260miniExtendPropertyBase {
  '@_xsi:type'?: 'ChipICN2260miniExtendProperty';
}
export interface ChipICN2260miniExtendPropertyEncoded extends ChipICN2260miniExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICN2260miniExtendProperty';
}
