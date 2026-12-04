import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipSM16399ExtendProperty,
  ChipSM16399ExtendPropertyEncoded,
} from './ChipSM16399ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16399RGBVExtendPropertyBase: t.Type<
  ChipSM16399RGBVExtendPropertyBase,
  ChipSM16399RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_37, // #414
      REGREMOVEBADPOINTSLENGTH: common.Int32_7, // #654
      GainMappingScale: common.Int32_0,
    }),
    t.partial({
      SpecialRegisterAddr: common.UInt32, // #420
      SpecialDataLen: common.Int32, // #422
      RedProperty: ChipSM16399ExtendProperty, // #424
      GreenProperty: ChipSM16399ExtendProperty, // #426
      BlueProperty: ChipSM16399ExtendProperty, // #428
      VRedProperty: ChipSM16399ExtendProperty, // #430
      IsUseNewModule: common.Bool, // #432
      ChipLibVersion: common.UInt8, // #434
      LowGrayHigh: common.UInt8, // #450
      LowGrayHighEn: common.Bool, // #467
      SmartValue: common.UInt8, // #479
      LittlePeriodCount: common.UInt8, // #491
      SetGclkFreqPByMySelfToConfigfile: common.Bool, // #503
      RefreshMagnificationP1: common.UInt8, // #515
      RefreshMagnificationP2: common.UInt8, // #532
      RefreshMagnificationP3: common.UInt8, // #549
      RefreshMagnificationR: common.UInt8, // #575
      LineScanGrayScale: common.Int32, // #587
      IsAdvancedMode: common.Bool, // #603
      OpenCircuitCheckEnable: common.Bool, // #615
      SmartEnergySaving: common.Bool, // #628
      SleepMode: common.Bool, // #641
      TakePhotosOptimization: common.Bool, // #718
      ErrRedGain: common.Int32, // #734
      ErrGreenGain: common.Int32, // #746
      ErrBlueGain: common.Int32,
    }),
  ],
  'ChipSM16399RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16399RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16399.decompiled.cs:413
 */
export const ChipSM16399RGBVExtendProperty: t.Type<
  ChipSM16399RGBVExtendProperty,
  ChipSM16399RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16399RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16399RGBVExtendProperty') }),
  ],
  'ChipSM16399RGBVExtendProperty',
);
export interface ChipSM16399RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  REGREMOVEBADPOINTSLENGTH: number;
  SpecialRegisterAddr?: number;
  SpecialDataLen?: number;
  RedProperty?: ChipSM16399ExtendProperty;
  GreenProperty?: ChipSM16399ExtendProperty;
  BlueProperty?: ChipSM16399ExtendProperty;
  VRedProperty?: ChipSM16399ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  LowGrayHigh?: number;
  LowGrayHighEn?: boolean;
  SmartValue?: number;
  LittlePeriodCount?: number;
  SetGclkFreqPByMySelfToConfigfile?: boolean;
  RefreshMagnificationP1?: number;
  RefreshMagnificationP2?: number;
  RefreshMagnificationP3?: number;
  RefreshMagnificationR?: number;
  LineScanGrayScale?: number;
  IsAdvancedMode?: boolean;
  OpenCircuitCheckEnable?: boolean;
  SmartEnergySaving?: boolean;
  SleepMode?: boolean;
  TakePhotosOptimization?: boolean;
  GainMappingScale: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
}
export interface ChipSM16399RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  REGREMOVEBADPOINTSLENGTH: number;
  SpecialRegisterAddr?: number;
  SpecialDataLen?: number;
  RedProperty?: ChipSM16399ExtendPropertyEncoded;
  GreenProperty?: ChipSM16399ExtendPropertyEncoded;
  BlueProperty?: ChipSM16399ExtendPropertyEncoded;
  VRedProperty?: ChipSM16399ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  LowGrayHigh?: number;
  LowGrayHighEn?: boolean;
  SmartValue?: number;
  LittlePeriodCount?: number;
  SetGclkFreqPByMySelfToConfigfile?: boolean;
  RefreshMagnificationP1?: number;
  RefreshMagnificationP2?: number;
  RefreshMagnificationP3?: number;
  RefreshMagnificationR?: number;
  LineScanGrayScale?: number;
  IsAdvancedMode?: boolean;
  OpenCircuitCheckEnable?: boolean;
  SmartEnergySaving?: boolean;
  SleepMode?: boolean;
  TakePhotosOptimization?: boolean;
  GainMappingScale: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
}
export interface ChipSM16399RGBVExtendProperty extends ChipSM16399RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16399RGBVExtendProperty';
}
export interface ChipSM16399RGBVExtendPropertyEncoded extends ChipSM16399RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16399RGBVExtendProperty';
}
