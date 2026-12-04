import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipICN2260ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_238, // #3724
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'), // #3726
      FirstRegArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #3730
      LowGrayHomogeneity: common.UInt8, // #3732
      LowGrayCorrectionOpen: common.UInt8, // #3744
      LowGrayCorrectionMode: common.UInt8, // #3756
      BlankingLevR: common.UInt8, // #3768
      BlankingLevG: common.UInt8, // #3780
      BlankingLevB: common.UInt8, // #3792
      BlankingLev2R: common.UInt8, // #3804
      BlankingLev2G: common.UInt8, // #3816
      BlankingLev2B: common.UInt8, // #3828
      LowGrayWideR: common.UInt8, // #3840
      LowGrayWideG: common.UInt8, // #3853
      LowGrayWideB: common.UInt8, // #3866
      LowGrayOptimizeR: common.UInt8, // #3879
      LowGrayOptimizeG: common.UInt8, // #3891
      LowGrayOptimizeB: common.UInt8, // #3903
      LowGrayLev: common.UInt8, // #3915
      LowGrayLevR: common.UInt8, // #3927
      LowGrayLevG: common.UInt8, // #3952
      LowGrayLevB: common.UInt8, // #3977
      FirstLineDarkCompensationMode: common.UInt8, // #4002
      FirstLineDarkCompensationR: common.UInt8, // #4014
      FirstLineDarkCompensationG: common.UInt8, // #4037
      FirstLineDarkCompensationB: common.UInt8, // #4060
      FirstLineDarkCompensationTimeR: common.UInt8, // #4083
      FirstLineDarkCompensationTimeG: common.UInt8, // #4095
      FirstLineDarkCompensationTimeB: common.UInt8, // #4107
      CouplingOptimizationMAX: common.UInt8, // #4119
      CouplingOptimizationR: common.UInt8, // #4121
      CouplingOptimizationG: common.UInt8, // #4133
      CouplingOptimizationB: common.UInt8, // #4145
      CouplingOptimizationENR: common.Bool, // #4157
      CouplingOptimizationENG: common.Bool, // #4169
      CouplingOptimizationENB: common.Bool, // #4181
      CouplingOptimizationTimeR: common.UInt8, // #4193
      CouplingOptimizationTimeG: common.UInt8, // #4205
      CouplingOptimizationTimeB: common.UInt8, // #4217
      LineBlankLevel: common.UInt8, // #4229
      BlackEconmic: common.Bool, // #4241
      SleepMode: common.Bool, // #4254
      IREFR: common.UInt8, // #4268
      LgainR: common.UInt8, // #4280
      Color_adjR: common.UInt8, // #4292
      IREFG: common.UInt8, // #4304
      LgainG: common.UInt8, // #4316
      Color_adjG: common.UInt8, // #4328
      IREFB: common.UInt8, // #4340
      LgainB: common.UInt8, // #4352
      Color_adjB: common.UInt8, // #4364
      RemoveBadEn: common.Bool, // #4376
      LevelTenR: common.UInt8, // #4390
      LevelTenG: common.UInt8, // #4402
      LevelTenB: common.UInt8, // #4414
      FreamIntervalEn: common.Bool, // #4426
      FreamInterval: common.UInt8, // #4438
      Agent: common.UInt8, // #4450
      LowGary: common.UInt8, // #4462
      Line_len: common.UInt8, // #4474
      Line_len2: common.UInt8, // #4486
      ScanNumIC1: common.UInt8, // #4498
      ScanNumIC2: common.UInt8, // #4510
      ScanType: common.UInt8, // #4522
      ScanNum: common.UInt8, // #4532
      ExtendMode: common.Bool,
    }),
  ],
  'ChipICN2260ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICN2260ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICN2260.decompiled.cs:3721
 */
export const ChipICN2260ExtendProperty = t.intersection(
  [
    ChipICN2260ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICN2260ExtendProperty') }),
  ],
  'ChipICN2260ExtendProperty',
);
export interface ChipICN2260ExtendProperty extends t.TypeOf<typeof ChipICN2260ExtendProperty> {}
