import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTLC5958ExtendPropertyBase: t.Type<
  ChipTLC5958ExtendPropertyBase,
  ChipTLC5958ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      GlobalBrightness: common.UInt8_4, // #63365
      RedGain: common.UInt16_256, // #63378
      GreenGain: common.UInt16_256, // #63391
      BlueGain: common.UInt16_256, // #63456
      SetTD0: common.UInt8_1, // #63469
      CheckVoltageSetting: common.UInt8_1,
    }),
    t.partial({
      RedLowAshEnhancedControl: common.UInt8, // #63417
      GreenLowAshEnhancedControl: common.UInt8, // #63430
      BlueLowAshEnhancedControl: common.UInt8, // #63443
      TimingControl: common.Bool, // #63482
      ImproveTheLowAsh: common.UInt8, // #63495
      PWMModelSelecte: common.Bool, // #63508
      RedInhibitoryControlEMI: common.Bool, // #63521
      GreenInhibitoryControlEMI: common.Bool, // #63534
      BlueInhibitoryControlEMI: common.Bool, // #63547
      ChargingMode: common.Bool, // #63560
      EdgeSetGCLK: common.Bool, // #63573
      PowerSavingModeSettings: common.Bool,
    }),
  ],
  'ChipTLC5958ExtendPropertyBase',
);
/**
 * Codec for {@link ChipTLC5958ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:63328
 */
export const ChipTLC5958ExtendProperty: t.Type<
  ChipTLC5958ExtendProperty,
  ChipTLC5958ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTLC5958ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTLC5958ExtendProperty') }),
  ],
  'ChipTLC5958ExtendProperty',
);
export interface ChipTLC5958ExtendPropertyBase extends ChipBaseExtendPropey {
  GlobalBrightness: number;
  RedGain: number;
  GreenGain: number;
  BlueGain: number;
  RedLowAshEnhancedControl?: number;
  GreenLowAshEnhancedControl?: number;
  BlueLowAshEnhancedControl?: number;
  TimingControl?: boolean;
  SetTD0: number;
  CheckVoltageSetting: number;
  ImproveTheLowAsh?: number;
  PWMModelSelecte?: boolean;
  RedInhibitoryControlEMI?: boolean;
  GreenInhibitoryControlEMI?: boolean;
  BlueInhibitoryControlEMI?: boolean;
  ChargingMode?: boolean;
  EdgeSetGCLK?: boolean;
  PowerSavingModeSettings?: boolean;
}
export interface ChipTLC5958ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  GlobalBrightness: number;
  RedGain: number;
  GreenGain: number;
  BlueGain: number;
  RedLowAshEnhancedControl?: number;
  GreenLowAshEnhancedControl?: number;
  BlueLowAshEnhancedControl?: number;
  TimingControl?: boolean;
  SetTD0: number;
  CheckVoltageSetting: number;
  ImproveTheLowAsh?: number;
  PWMModelSelecte?: boolean;
  RedInhibitoryControlEMI?: boolean;
  GreenInhibitoryControlEMI?: boolean;
  BlueInhibitoryControlEMI?: boolean;
  ChargingMode?: boolean;
  EdgeSetGCLK?: boolean;
  PowerSavingModeSettings?: boolean;
}
export interface ChipTLC5958ExtendProperty extends ChipTLC5958ExtendPropertyBase {
  '@_xsi:type'?: 'ChipTLC5958ExtendProperty';
}
export interface ChipTLC5958ExtendPropertyEncoded extends ChipTLC5958ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTLC5958ExtendProperty';
}
