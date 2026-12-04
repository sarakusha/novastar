import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipTLC5958ExtendPropertyBase: t.Type<
  ChipTLC5958ExtendPropertyBase,
  ChipTLC5958ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      GlobalBrightness: common.UInt8_4, // #60974
      RedGain: common.UInt16_256, // #60987
      GreenGain: common.UInt16_256, // #61000
      BlueGain: common.UInt16_256, // #61065
      SetTD0: common.UInt8_1, // #61078
      CheckVoltageSetting: common.UInt8_1,
    }),
    t.partial({
      RedLowAshEnhancedControl: common.UInt8, // #61026
      GreenLowAshEnhancedControl: common.UInt8, // #61039
      BlueLowAshEnhancedControl: common.UInt8, // #61052
      TimingControl: common.Bool, // #61091
      ImproveTheLowAsh: common.UInt8, // #61104
      PWMModelSelecte: common.Bool, // #61117
      RedInhibitoryControlEMI: common.Bool, // #61130
      GreenInhibitoryControlEMI: common.Bool, // #61143
      BlueInhibitoryControlEMI: common.Bool, // #61156
      ChargingMode: common.Bool, // #61169
      EdgeSetGCLK: common.Bool, // #61182
      PowerSavingModeSettings: common.Bool,
    }),
  ],
  'ChipTLC5958ExtendPropertyBase',
);
/**
 * Codec for {@link ChipTLC5958ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:60937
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
export type ChipTLC5958ExtendPropertyBaseEncoded = ChipTLC5958ExtendPropertyBase;
export interface ChipTLC5958ExtendProperty extends ChipTLC5958ExtendPropertyBase {
  '@_xsi:type'?: 'ChipTLC5958ExtendProperty';
}
export type ChipTLC5958ExtendPropertyEncoded = ChipTLC5958ExtendProperty;
