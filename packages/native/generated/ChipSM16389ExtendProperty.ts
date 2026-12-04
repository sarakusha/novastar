import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16389ExtendPropertyBase: t.Type<
  ChipSM16389ExtendPropertyBase,
  ChipSM16389ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_34, // #1007
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      EnergyPattern: common.UInt8, // #1011
      LowGrayHomogeneity: common.UInt8, // #1023
      CouplingOptimize2: common.Int32, // #1035
      BlankingTime1: common.UInt8, // #1048
      FirstLineCompensation: common.UInt8, // #1060
      LowGrayOptimize2: common.UInt8, // #1072
      OpenTest: common.Bool, // #1084
      EliminateOpenCrossGrade: common.UInt8, // #1096
      CouplingEnhancePattern: common.Bool, // #1108
      LowGrayOptimize1: common.UInt8, // #1120
      LowGrayAcrossStripeOptimize: common.UInt8, // #1132
      CouplingGrade: common.UInt8, // #1144
      Gain: common.Int32, // #1156
      BlankingGrade1: common.UInt8, // #1168
      FirstLineDarkCompensationGrade: common.UInt8, // #1180
      BlankingOpen2: common.Bool, // #1192
      BlankingGrade2: common.UInt8, // #1204
      BlankingOpen3: common.Bool, // #1216
      BlankingGrade3: common.UInt8, // #1228
      CouplingOptimize1: common.UInt8,
    }),
  ],
  'ChipSM16389ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16389ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16389.decompiled.cs:1006
 */
export const ChipSM16389ExtendProperty: t.Type<
  ChipSM16389ExtendProperty,
  ChipSM16389ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16389ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16389ExtendProperty') }),
  ],
  'ChipSM16389ExtendProperty',
);
export interface ChipSM16389ExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  EnergyPattern?: number;
  LowGrayHomogeneity?: number;
  CouplingOptimize2?: number;
  BlankingTime1?: number;
  FirstLineCompensation?: number;
  LowGrayOptimize2?: number;
  OpenTest?: boolean;
  EliminateOpenCrossGrade?: number;
  CouplingEnhancePattern?: boolean;
  LowGrayOptimize1?: number;
  LowGrayAcrossStripeOptimize?: number;
  CouplingGrade?: number;
  Gain?: number;
  BlankingGrade1?: number;
  FirstLineDarkCompensationGrade?: number;
  BlankingOpen2?: boolean;
  BlankingGrade2?: number;
  BlankingOpen3?: boolean;
  BlankingGrade3?: number;
  CouplingOptimize1?: number;
}
export interface ChipSM16389ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RegisterArray: number[];
  EnergyPattern?: number;
  LowGrayHomogeneity?: number;
  CouplingOptimize2?: number;
  BlankingTime1?: number;
  FirstLineCompensation?: number;
  LowGrayOptimize2?: number;
  OpenTest?: boolean;
  EliminateOpenCrossGrade?: number;
  CouplingEnhancePattern?: boolean;
  LowGrayOptimize1?: number;
  LowGrayAcrossStripeOptimize?: number;
  CouplingGrade?: number;
  Gain?: number;
  BlankingGrade1?: number;
  FirstLineDarkCompensationGrade?: number;
  BlankingOpen2?: boolean;
  BlankingGrade2?: number;
  BlankingOpen3?: boolean;
  BlankingGrade3?: number;
  CouplingOptimize1?: number;
}
export interface ChipSM16389ExtendProperty extends ChipSM16389ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16389ExtendProperty';
}
export interface ChipSM16389ExtendPropertyEncoded extends ChipSM16389ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16389ExtendProperty';
}
