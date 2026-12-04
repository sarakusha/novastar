import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16389SFExtendPropertyBase: t.Type<
  ChipSM16389SFExtendPropertyBase,
  ChipSM16389SFExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_34, // #49
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #53
      CouplingOptimizeEn3: common.Bool, // #55
      CouplingOptimizeLevel3: common.UInt8, // #67
      CouplingOptimizeEn4: common.Bool, // #79
      AwaitMode: common.Bool, // #91
      AutoEnergyPattern: common.Bool, // #103
      LowGrayHomogeneity: common.UInt8, // #115
      CouplingOptimize2: common.Int32, // #127
      BlankingTime1: common.UInt8, // #140
      FirstLineCompensation: common.UInt8, // #152
      FramesSynchronizationMode: common.Bool, // #164
      LowGrayOptimize2: common.UInt8, // #176
      OpenTest: common.Bool, // #188
      EliminateOpenCrossGrade: common.UInt8, // #200
      CouplingEnhancePattern: common.Bool, // #212
      LowGrayOptimize1: common.UInt8, // #224
      LowGrayAcrossStripeOptimize: common.UInt8, // #236
      CouplingGrade: common.UInt8, // #248
      Gain: common.Int32, // #260
      BlankingGrade1: common.UInt8, // #272
      FirstLineDarkCompensationGrade: common.UInt8, // #284
      BlankingOpen2: common.Bool, // #296
      BlankingGrade2: common.UInt8, // #308
      BlankingTime2: common.UInt8, // #320
      CouplingOptimize1: common.UInt8,
    }),
  ],
  'ChipSM16389SFExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16389SFExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16389SF.decompiled.cs:48
 */
export const ChipSM16389SFExtendProperty: t.Type<
  ChipSM16389SFExtendProperty,
  ChipSM16389SFExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16389SFExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16389SFExtendProperty') }),
  ],
  'ChipSM16389SFExtendProperty',
);
export interface ChipSM16389SFExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  FirstRegValue?: number;
  CouplingOptimizeEn3?: boolean;
  CouplingOptimizeLevel3?: number;
  CouplingOptimizeEn4?: boolean;
  AwaitMode?: boolean;
  AutoEnergyPattern?: boolean;
  LowGrayHomogeneity?: number;
  CouplingOptimize2?: number;
  BlankingTime1?: number;
  FirstLineCompensation?: number;
  FramesSynchronizationMode?: boolean;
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
  BlankingTime2?: number;
  CouplingOptimize1?: number;
}
export interface ChipSM16389SFExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RegisterArray: number[];
  FirstRegValue?: number;
  CouplingOptimizeEn3?: boolean;
  CouplingOptimizeLevel3?: number;
  CouplingOptimizeEn4?: boolean;
  AwaitMode?: boolean;
  AutoEnergyPattern?: boolean;
  LowGrayHomogeneity?: number;
  CouplingOptimize2?: number;
  BlankingTime1?: number;
  FirstLineCompensation?: number;
  FramesSynchronizationMode?: boolean;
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
  BlankingTime2?: number;
  CouplingOptimize1?: number;
}
export interface ChipSM16389SFExtendProperty extends ChipSM16389SFExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16389SFExtendProperty';
}
export interface ChipSM16389SFExtendPropertyEncoded extends ChipSM16389SFExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16389SFExtendProperty';
}
