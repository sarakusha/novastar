import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICN2260ExtendPropertyBase: t.Type<
  ChipICN2260ExtendPropertyBase,
  ChipICN2260ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_238, // #3727
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'), // #3729
      FirstRegArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #3733
      LowGrayHomogeneity: common.UInt8, // #3735
      LowGrayCorrectionOpen: common.UInt8, // #3747
      LowGrayCorrectionMode: common.UInt8, // #3759
      BlankingLevR: common.UInt8, // #3771
      BlankingLevG: common.UInt8, // #3783
      BlankingLevB: common.UInt8, // #3795
      BlankingLev2R: common.UInt8, // #3807
      BlankingLev2G: common.UInt8, // #3819
      BlankingLev2B: common.UInt8, // #3831
      LowGrayWideR: common.UInt8, // #3843
      LowGrayWideG: common.UInt8, // #3856
      LowGrayWideB: common.UInt8, // #3869
      LowGrayOptimizeR: common.UInt8, // #3882
      LowGrayOptimizeG: common.UInt8, // #3894
      LowGrayOptimizeB: common.UInt8, // #3906
      LowGrayLev: common.UInt8, // #3918
      LowGrayLevR: common.UInt8, // #3930
      LowGrayLevG: common.UInt8, // #3955
      LowGrayLevB: common.UInt8, // #3980
      FirstLineDarkCompensationMode: common.UInt8, // #4005
      FirstLineDarkCompensationR: common.UInt8, // #4017
      FirstLineDarkCompensationG: common.UInt8, // #4040
      FirstLineDarkCompensationB: common.UInt8, // #4063
      FirstLineDarkCompensationTimeR: common.UInt8, // #4086
      FirstLineDarkCompensationTimeG: common.UInt8, // #4098
      FirstLineDarkCompensationTimeB: common.UInt8, // #4110
      CouplingOptimizationMAX: common.UInt8, // #4122
      CouplingOptimizationR: common.UInt8, // #4124
      CouplingOptimizationG: common.UInt8, // #4136
      CouplingOptimizationB: common.UInt8, // #4148
      CouplingOptimizationENR: common.Bool, // #4160
      CouplingOptimizationENG: common.Bool, // #4172
      CouplingOptimizationENB: common.Bool, // #4184
      CouplingOptimizationTimeR: common.UInt8, // #4196
      CouplingOptimizationTimeG: common.UInt8, // #4208
      CouplingOptimizationTimeB: common.UInt8, // #4220
      LineBlankLevel: common.UInt8, // #4232
      BlackEconmic: common.Bool, // #4244
      SleepMode: common.Bool, // #4257
      IREFR: common.UInt8, // #4271
      LgainR: common.UInt8, // #4283
      Color_adjR: common.UInt8, // #4295
      IREFG: common.UInt8, // #4307
      LgainG: common.UInt8, // #4319
      Color_adjG: common.UInt8, // #4331
      IREFB: common.UInt8, // #4343
      LgainB: common.UInt8, // #4355
      Color_adjB: common.UInt8, // #4367
      RemoveBadEn: common.Bool, // #4379
      LevelTenR: common.UInt8, // #4393
      LevelTenG: common.UInt8, // #4405
      LevelTenB: common.UInt8, // #4417
      FreamIntervalEn: common.Bool, // #4429
      FreamInterval: common.UInt8, // #4441
      Agent: common.UInt8, // #4453
      LowGary: common.UInt8, // #4465
      Line_len: common.UInt8, // #4477
      Line_len2: common.UInt8, // #4489
      ScanNumIC1: common.UInt8, // #4501
      ScanNumIC2: common.UInt8, // #4513
      ScanType: common.UInt8, // #4525
      ScanNum: common.UInt8, // #4535
      ExtendMode: common.Bool,
    }),
  ],
  'ChipICN2260ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICN2260ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICN2260.decompiled.cs:3726
 */
export const ChipICN2260ExtendProperty: t.Type<
  ChipICN2260ExtendProperty,
  ChipICN2260ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICN2260ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICN2260ExtendProperty') }),
  ],
  'ChipICN2260ExtendProperty',
);
export interface ChipICN2260ExtendPropertyBase extends ChipBaseExtendPropey {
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
  ScanType?: number;
  ScanNum?: number;
  ExtendMode?: boolean;
}
export interface ChipICN2260ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
  ScanType?: number;
  ScanNum?: number;
  ExtendMode?: boolean;
}
export interface ChipICN2260ExtendProperty extends ChipICN2260ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICN2260ExtendProperty';
}
export interface ChipICN2260ExtendPropertyEncoded extends ChipICN2260ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICN2260ExtendProperty';
}
