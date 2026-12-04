import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipCFD855AExtendPropertyBase: t.Type<
  ChipCFD855AExtendPropertyBase,
  ChipCFD855AExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3233
      ChipLibVersion: common.UInt8, // #3235
      LowAshEnhanceUniformity: common.UInt8, // #3237
      ChangeLineBlankingLevel: common.UInt8, // #3249
      CouplingBlankingLevel: common.UInt8, // #3261
      ColumnBlankingInterval: common.UInt8, // #3273
      CoupledBlankingMode: common.UInt8, // #3285
      LineBreakBlankingMode: common.UInt8, // #3297
      OpenProtectEnable: common.Bool, // #3309
      OpenCircuitDetectionSuspends: common.Bool, // #3321
      CurrentGear: common.UInt8, // #3333
      ConstantCurrentInflectionPoint: common.UInt8, // #3345
      OpenDetectionVoltage: common.UInt8, // #3357
      PreDriverStrength: common.UInt8, // #3369
      PreDriverMode: common.UInt8, // #3381
      LowGrayCompsentionStrength: common.UInt8, // #3393
      LowGrayCompsentionMode: common.UInt8, // #3405
      DynamicEnergySavingEn1: common.Bool, // #3431
      LineBlankEnhanceModeEn: common.Bool, // #3443
      ParityScanningEnable: common.Bool, // #3455
      CouplingOptimizationSetting: common.UInt8, // #3467
      GclkSelection: common.UInt8, // #3479
      OpenCircuitDeteAutoRecoverEnableLevMode: common.UInt8, // #3491
      OpenCircuitDeteAutoRecoverEnableLev: common.UInt8, // #3503
      GrayScaleEnhancementEnable: common.Bool,
    }),
  ],
  'ChipCFD855AExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD855AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD855A.decompiled.cs:3230
 */
export const ChipCFD855AExtendProperty: t.Type<
  ChipCFD855AExtendProperty,
  ChipCFD855AExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD855AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD855AExtendProperty') }),
  ],
  'ChipCFD855AExtendProperty',
);
export interface ChipCFD855AExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  LowAshEnhanceUniformity?: number;
  ChangeLineBlankingLevel?: number;
  CouplingBlankingLevel?: number;
  ColumnBlankingInterval?: number;
  CoupledBlankingMode?: number;
  LineBreakBlankingMode?: number;
  OpenProtectEnable?: boolean;
  OpenCircuitDetectionSuspends?: boolean;
  CurrentGear?: number;
  ConstantCurrentInflectionPoint?: number;
  OpenDetectionVoltage?: number;
  PreDriverStrength?: number;
  PreDriverMode?: number;
  LowGrayCompsentionStrength?: number;
  LowGrayCompsentionMode?: number;
  DynamicEnergySavingEn1?: boolean;
  LineBlankEnhanceModeEn?: boolean;
  ParityScanningEnable?: boolean;
  CouplingOptimizationSetting?: number;
  GclkSelection?: number;
  OpenCircuitDeteAutoRecoverEnableLevMode?: number;
  OpenCircuitDeteAutoRecoverEnableLev?: number;
  GrayScaleEnhancementEnable?: boolean;
}
export type ChipCFD855AExtendPropertyBaseEncoded = ChipCFD855AExtendPropertyBase;
export interface ChipCFD855AExtendProperty extends ChipCFD855AExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD855AExtendProperty';
}
export type ChipCFD855AExtendPropertyEncoded = ChipCFD855AExtendProperty;
