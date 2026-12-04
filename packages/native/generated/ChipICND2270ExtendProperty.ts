import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipICND2270ExtendPropertyBase: t.Type<
  ChipICND2270ExtendPropertyBase,
  ChipICND2270ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_256, // #3509
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'), // #3511
      FirstRegArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #3515
      LowGrayHomogeneity: common.UInt8, // #3517
      BlankingLevR: common.UInt8, // #3529
      BlankingLevG: common.UInt8, // #3541
      BlankingLevB: common.UInt8, // #3553
      BlankingLev2R: common.UInt8, // #3565
      BlankingLev2G: common.UInt8, // #3577
      BlankingLev2B: common.UInt8, // #3589
      LowGrayWideR: common.UInt8, // #3601
      LowGrayWideG: common.UInt8, // #3614
      LowGrayWideB: common.UInt8, // #3627
      LowGrayOptimizeR: common.UInt8, // #3640
      LowGrayOptimizeG: common.UInt8, // #3652
      LowGrayOptimizeB: common.UInt8, // #3664
      LowGrayLev: common.UInt8, // #3676
      LowGrayLevR: common.UInt8, // #3688
      LowGrayLevG: common.UInt8, // #3713
      LowGrayLevB: common.UInt8, // #3738
      FirstLineDarkCompensationMode: common.UInt8, // #3763
      FirstLineDarkCompensationR: common.UInt8, // #3775
      FirstLineDarkCompensationG: common.UInt8, // #3798
      FirstLineDarkCompensationB: common.UInt8, // #3821
      FirstLineDarkCompensationTimeR: common.UInt8, // #3844
      FirstLineDarkCompensationTimeG: common.UInt8, // #3856
      FirstLineDarkCompensationTimeB: common.UInt8, // #3868
      CouplingOptimizationR: common.UInt8, // #3880
      CouplingOptimizationG: common.UInt8, // #3892
      CouplingOptimizationB: common.UInt8, // #3904
      CouplingOptimizationENR: common.Bool, // #3916
      CouplingOptimizationENG: common.Bool, // #3928
      CouplingOptimizationENB: common.Bool, // #3940
      CouplingOptimizationTimeR: common.UInt8, // #3952
      CouplingOptimizationTimeG: common.UInt8, // #3964
      CouplingOptimizationTimeB: common.UInt8, // #3976
      LineBlankLevel: common.UInt8, // #3988
      BlackEconmic: common.Bool, // #4000
      SleepMode: common.Bool, // #4013
      HighGrayMode: common.Bool, // #4025
      IREFR: common.UInt8, // #4037
      LgainR: common.UInt8, // #4049
      Color_adjR: common.UInt8, // #4061
      IREFG: common.UInt8, // #4073
      LgainG: common.UInt8, // #4085
      Color_adjG: common.UInt8, // #4097
      IREFB: common.UInt8, // #4109
      LgainB: common.UInt8, // #4121
      Color_adjB: common.UInt8, // #4133
      RemoveBadEn: common.Bool, // #4145
      RemoveBadEnMode: common.Bool, // #4158
      IntervalOptimization: common.UInt8, // #4170
      IntervalOptimizationEn: common.Bool, // #4182
      Agent: common.UInt8, // #4194
      AgentHigh: common.UInt8, // #4206
      LowGary: common.UInt8, // #4218
      LowGrayCorrectionOpen: common.UInt8, // #4258
      Line_len: common.UInt8, // #4270
      Line_len2: common.UInt8, // #4282
      ScanNumIC1: common.UInt8, // #4294
      ScanNumIC2: common.UInt8, // #4306
      ScanNumIC3: common.UInt8, // #4318
      ExtendMode: common.Bool,
    }),
  ],
  'ChipICND2270ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2270ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICN2270.decompiled.cs:3506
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
export type ChipICND2270ExtendPropertyBaseEncoded = ChipICND2270ExtendPropertyBase;
export interface ChipICND2270ExtendProperty extends ChipICND2270ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2270ExtendProperty';
}
export type ChipICND2270ExtendPropertyEncoded = ChipICND2270ExtendProperty;
