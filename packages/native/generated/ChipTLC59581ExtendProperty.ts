import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipTLC59581ExtendPropertyBase: t.Type<
  ChipTLC59581ExtendPropertyBase,
  ChipTLC59581ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      GlobalBrightness: common.UInt8_4, // #61302
      RedGain: common.UInt16_256, // #61315
      GreenGain: common.UInt16_256, // #61328
      BlueGain: common.UInt16_256, // #61406
      SetTD0: common.UInt8_1, // #61445
      GamaValue: common.UInt8_255, // #61458
      RedNegVoltageCtrl: common.UInt8_3, // #61470
      GreenNegVoltageCtrl: common.UInt8_3, // #61483
      BlueNegVoltageCtrl: common.UInt8_3,
    }),
    t.partial({
      RedInhibitoryControlEMI: common.Bool, // #61354
      GreenInhibitoryControlEMI: common.Bool, // #61367
      BlueInhibitoryControlEMI: common.Bool, // #61380
      PrechargeModeControl: common.UInt8, // #61393
      CaterpillarElimination: common.UInt8, // #61419
      EdgeSetGCLK: common.UInt8, // #61432
      PWMModelSelecte: common.Bool, // #61496
      RedInterference: common.UInt8, // #61509
      GreenInterference: common.UInt8, // #61522
      BlueInterference: common.UInt8, // #61535
      HardwarePar: common.UInt8, // #61548
      PowerSavingModeSettings: common.Bool, // #61561
      RedLowGrayscaleUniformity: common.UInt8, // #61574
      GreenLowGrayscaleUniformity: common.UInt8, // #61587
      BlueLowGrayscaleUniformity: common.UInt8, // #61600
      HighLightInterference: common.Bool,
    }),
  ],
  'ChipTLC59581ExtendPropertyBase',
);
/**
 * Codec for {@link ChipTLC59581ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:61251
 */
export const ChipTLC59581ExtendProperty: t.Type<
  ChipTLC59581ExtendProperty,
  ChipTLC59581ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTLC59581ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTLC59581ExtendProperty') }),
  ],
  'ChipTLC59581ExtendProperty',
);
export interface ChipTLC59581ExtendPropertyBase extends ChipBaseExtendPropey {
  GlobalBrightness: number;
  RedGain: number;
  GreenGain: number;
  BlueGain: number;
  RedInhibitoryControlEMI?: boolean;
  GreenInhibitoryControlEMI?: boolean;
  BlueInhibitoryControlEMI?: boolean;
  PrechargeModeControl?: number;
  CaterpillarElimination?: number;
  SetTD0: number;
  EdgeSetGCLK?: number;
  PWMModelSelecte?: boolean;
  GamaValue: number;
  RedNegVoltageCtrl: number;
  GreenNegVoltageCtrl: number;
  BlueNegVoltageCtrl: number;
  RedInterference?: number;
  GreenInterference?: number;
  BlueInterference?: number;
  HardwarePar?: number;
  PowerSavingModeSettings?: boolean;
  RedLowGrayscaleUniformity?: number;
  GreenLowGrayscaleUniformity?: number;
  BlueLowGrayscaleUniformity?: number;
  HighLightInterference?: boolean;
}
export type ChipTLC59581ExtendPropertyBaseEncoded = ChipTLC59581ExtendPropertyBase;
export interface ChipTLC59581ExtendProperty extends ChipTLC59581ExtendPropertyBase {
  '@_xsi:type'?: 'ChipTLC59581ExtendProperty';
}
export type ChipTLC59581ExtendPropertyEncoded = ChipTLC59581ExtendProperty;
