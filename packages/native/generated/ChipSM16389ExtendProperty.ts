import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipSM16389ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_34, // #1006
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      EnergyPattern: common.UInt8, // #1010
      LowGrayHomogeneity: common.UInt8, // #1022
      CouplingOptimize2: common.Int32, // #1034
      BlankingTime1: common.UInt8, // #1047
      FirstLineCompensation: common.UInt8, // #1059
      LowGrayOptimize2: common.UInt8, // #1071
      OpenTest: common.Bool, // #1083
      EliminateOpenCrossGrade: common.UInt8, // #1095
      CouplingEnhancePattern: common.Bool, // #1107
      LowGrayOptimize1: common.UInt8, // #1119
      LowGrayAcrossStripeOptimize: common.UInt8, // #1131
      CouplingGrade: common.UInt8, // #1143
      Gain: common.Int32, // #1155
      BlankingGrade1: common.UInt8, // #1167
      FirstLineDarkCompensationGrade: common.UInt8, // #1179
      BlankingOpen2: common.Bool, // #1191
      BlankingGrade2: common.UInt8, // #1203
      BlankingOpen3: common.Bool, // #1215
      BlankingGrade3: common.UInt8, // #1227
      CouplingOptimize1: common.UInt8,
    }),
  ],
  'ChipSM16389ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16389ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16389.decompiled.cs:1003
 */
export const ChipSM16389ExtendProperty = t.intersection(
  [
    ChipSM16389ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16389ExtendProperty') }),
  ],
  'ChipSM16389ExtendProperty',
);
export interface ChipSM16389ExtendProperty extends t.TypeOf<typeof ChipSM16389ExtendProperty> {}
