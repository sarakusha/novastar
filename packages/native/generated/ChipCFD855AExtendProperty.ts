import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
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
      IsUseNewModule: common.Bool, // #3337
      ChipLibVersion: common.UInt8, // #3339
      LowAshEnhanceUniformity: common.UInt8, // #3341
      ChangeLineBlankingLevel: common.UInt8, // #3353
      CouplingBlankingLevel: common.UInt8, // #3365
      ColumnBlankingInterval: common.UInt8, // #3377
      CoupledBlankingMode: common.UInt8, // #3389
      LineBreakBlankingMode: common.UInt8, // #3401
      OpenProtectEnable: common.Bool, // #3413
      OpenCircuitDetectionSuspends: common.Bool, // #3425
      CurrentGear: common.UInt8, // #3437
      ConstantCurrentInflectionPoint: common.UInt8, // #3449
      OpenDetectionVoltage: common.UInt8, // #3461
      PreDriverStrength: common.UInt8, // #3473
      PreDriverMode: common.UInt8, // #3485
      LowGrayCompsentionStrength: common.UInt8, // #3497
      LowGrayCompsentionMode: common.UInt8, // #3509
      DynamicEnergySavingEn1: common.Bool, // #3535
      LineBlankEnhanceModeEn: common.Bool, // #3547
      ParityScanningEnable: common.Bool, // #3559
      CouplingOptimizationSetting: common.UInt8, // #3571
      GclkSelection: common.UInt8, // #3583
      OpenCircuitDeteAutoRecoverEnableLevMode: common.UInt8, // #3595
      OpenCircuitDeteAutoRecoverEnableLev: common.UInt8, // #3607
      GrayScaleEnhancementEnable: common.Bool,
    }),
  ],
  'ChipCFD855AExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD855AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD855A.decompiled.cs:3334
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
export interface ChipCFD855AExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipCFD855AExtendProperty extends ChipCFD855AExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD855AExtendProperty';
}
export interface ChipCFD855AExtendPropertyEncoded extends ChipCFD855AExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD855AExtendProperty';
}
