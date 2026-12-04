import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2270ExtendPropertyBase: t.Type<
  ChipICND2270ExtendPropertyBase,
  ChipICND2270ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_256, // #3519
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'), // #3521
      FirstRegArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #3525
      LowGrayHomogeneity: common.UInt8, // #3527
      BlankingLevR: common.UInt8, // #3539
      BlankingLevG: common.UInt8, // #3551
      BlankingLevB: common.UInt8, // #3563
      BlankingLev2R: common.UInt8, // #3575
      BlankingLev2G: common.UInt8, // #3587
      BlankingLev2B: common.UInt8, // #3599
      LowGrayWideR: common.UInt8, // #3611
      LowGrayWideG: common.UInt8, // #3624
      LowGrayWideB: common.UInt8, // #3637
      LowGrayOptimizeR: common.UInt8, // #3650
      LowGrayOptimizeG: common.UInt8, // #3662
      LowGrayOptimizeB: common.UInt8, // #3674
      LowGrayLev: common.UInt8, // #3686
      LowGrayLevR: common.UInt8, // #3698
      LowGrayLevG: common.UInt8, // #3723
      LowGrayLevB: common.UInt8, // #3748
      FirstLineDarkCompensationMode: common.UInt8, // #3773
      FirstLineDarkCompensationR: common.UInt8, // #3785
      FirstLineDarkCompensationG: common.UInt8, // #3808
      FirstLineDarkCompensationB: common.UInt8, // #3831
      FirstLineDarkCompensationTimeR: common.UInt8, // #3854
      FirstLineDarkCompensationTimeG: common.UInt8, // #3866
      FirstLineDarkCompensationTimeB: common.UInt8, // #3878
      CouplingOptimizationR: common.UInt8, // #3890
      CouplingOptimizationG: common.UInt8, // #3902
      CouplingOptimizationB: common.UInt8, // #3914
      CouplingOptimizationENR: common.Bool, // #3926
      CouplingOptimizationENG: common.Bool, // #3938
      CouplingOptimizationENB: common.Bool, // #3950
      CouplingOptimizationTimeR: common.UInt8, // #3962
      CouplingOptimizationTimeG: common.UInt8, // #3974
      CouplingOptimizationTimeB: common.UInt8, // #3986
      LineBlankLevel: common.UInt8, // #3998
      BlackEconmic: common.Bool, // #4010
      SleepMode: common.Bool, // #4023
      HighGrayMode: common.Bool, // #4035
      IREFR: common.UInt8, // #4047
      LgainR: common.UInt8, // #4059
      Color_adjR: common.UInt8, // #4071
      IREFG: common.UInt8, // #4083
      LgainG: common.UInt8, // #4095
      Color_adjG: common.UInt8, // #4107
      IREFB: common.UInt8, // #4119
      LgainB: common.UInt8, // #4131
      Color_adjB: common.UInt8, // #4143
      RemoveBadEn: common.Bool, // #4155
      RemoveBadEnMode: common.Bool, // #4168
      IntervalOptimization: common.UInt8, // #4180
      IntervalOptimizationEn: common.Bool, // #4192
      Agent: common.UInt8, // #4204
      AgentHigh: common.UInt8, // #4216
      LowGary: common.UInt8, // #4228
      LowGrayCorrectionOpen: common.UInt8, // #4268
      Line_len: common.UInt8, // #4280
      Line_len2: common.UInt8, // #4292
      ScanNumIC1: common.UInt8, // #4304
      ScanNumIC2: common.UInt8, // #4316
      ScanNumIC3: common.UInt8, // #4328
      ExtendMode: common.Bool,
    }),
  ],
  'ChipICND2270ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2270ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICN2270.decompiled.cs:3518
 */
export const ChipICND2270ExtendProperty: t.Type<
  ChipICND2270ExtendProperty,
  ChipICND2270ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2270ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2270ExtendProperty') }),
  ],
  'ChipICND2270ExtendProperty',
);
export interface ChipICND2270ExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  FirstRegArray: number[];
  FirstRegValue?: number;
  LowGrayHomogeneity?: number;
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
  HighGrayMode?: boolean;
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
  RemoveBadEnMode?: boolean;
  IntervalOptimization?: number;
  IntervalOptimizationEn?: boolean;
  Agent?: number;
  AgentHigh?: number;
  LowGary?: number;
  LowGrayCorrectionOpen?: number;
  Line_len?: number;
  Line_len2?: number;
  ScanNumIC1?: number;
  ScanNumIC2?: number;
  ScanNumIC3?: number;
  ExtendMode?: boolean;
}
export interface ChipICND2270ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RegisterArray: number[];
  FirstRegArray: number[];
  FirstRegValue?: number;
  LowGrayHomogeneity?: number;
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
  HighGrayMode?: boolean;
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
  RemoveBadEnMode?: boolean;
  IntervalOptimization?: number;
  IntervalOptimizationEn?: boolean;
  Agent?: number;
  AgentHigh?: number;
  LowGary?: number;
  LowGrayCorrectionOpen?: number;
  Line_len?: number;
  Line_len2?: number;
  ScanNumIC1?: number;
  ScanNumIC2?: number;
  ScanNumIC3?: number;
  ExtendMode?: boolean;
}
export interface ChipICND2270ExtendProperty extends ChipICND2270ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2270ExtendProperty';
}
export interface ChipICND2270ExtendPropertyEncoded extends ChipICND2270ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2270ExtendProperty';
}
