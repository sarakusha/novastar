import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCX5720ExtendPropertyBase: t.Type<
  ChipCX5720ExtendPropertyBase,
  ChipCX5720ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      FirstRegValue: common.UInt16, // #1527
      SecondRegValue: common.UInt16, // #1529
      ThirdRegValue: common.UInt16, // #1531
      GhostShadowEliminationLevel: common.UInt8, // #1533
      ShadowEhancedModeEn: common.Bool, // #1545
      CoupledEliminationLevel: common.UInt8, // #1557
      CoupledElimination: common.Bool, // #1569
      FirstLineDark: common.UInt8, // #1581
      LowAshCompensationOne: common.UInt8, // #1593
      LowAshCompensationTwo: common.UInt8, // #1605
      SlowMotionEffect: common.Bool, // #1617
      OpenCircuitDetectionResult: common.Bool, // #1629
      ShortCircuitDetectionResult: common.Bool, // #1641
      OpenCircuitDetectionLevel: common.Int32, // #1653
      ShortCircuitDetectionLevel: common.UInt8, // #1665
      ChipCurrentGain1: common.UInt8, // #1677
    }),
  ],
  'ChipCX5720ExtendPropertyBase',
);
/**
 * Codec for {@link ChipCX5720ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCX5720.decompiled.cs:1526
 */
export const ChipCX5720ExtendProperty: t.Type<
  ChipCX5720ExtendProperty,
  ChipCX5720ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCX5720ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCX5720ExtendProperty') }),
  ],
  'ChipCX5720ExtendProperty',
);
export interface ChipCX5720ExtendPropertyBase extends ChipBaseExtendPropey {
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  GhostShadowEliminationLevel?: number;
  ShadowEhancedModeEn?: boolean;
  CoupledEliminationLevel?: number;
  CoupledElimination?: boolean;
  FirstLineDark?: number;
  LowAshCompensationOne?: number;
  LowAshCompensationTwo?: number;
  SlowMotionEffect?: boolean;
  OpenCircuitDetectionResult?: boolean;
  ShortCircuitDetectionResult?: boolean;
  OpenCircuitDetectionLevel?: number;
  ShortCircuitDetectionLevel?: number;
  ChipCurrentGain1?: number;
}
export interface ChipCX5720ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  GhostShadowEliminationLevel?: number;
  ShadowEhancedModeEn?: boolean;
  CoupledEliminationLevel?: number;
  CoupledElimination?: boolean;
  FirstLineDark?: number;
  LowAshCompensationOne?: number;
  LowAshCompensationTwo?: number;
  SlowMotionEffect?: boolean;
  OpenCircuitDetectionResult?: boolean;
  ShortCircuitDetectionResult?: boolean;
  OpenCircuitDetectionLevel?: number;
  ShortCircuitDetectionLevel?: number;
  ChipCurrentGain1?: number;
}
export interface ChipCX5720ExtendProperty extends ChipCX5720ExtendPropertyBase {
  '@_xsi:type'?: 'ChipCX5720ExtendProperty';
}
export interface ChipCX5720ExtendPropertyEncoded extends ChipCX5720ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCX5720ExtendProperty';
}
