import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipCFD555BExtendPropertyBase: t.Type<
  ChipCFD555BExtendPropertyBase,
  ChipCFD555BExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3490
      ChipLibVersion: common.UInt8, // #3492
      RefreshRate: common.UInt8, // #3494
      LowAshEnhanceUniformity: common.UInt8, // #3506
      ChangeLineBlankingLevel: common.UInt8, // #3518
      CouplingBlankingLevel: common.UInt8, // #3530
      ColumnBlankingInterval: common.UInt8, // #3542
      CoupledBlankingMode: common.UInt8, // #3554
      LineBreakBlankingMode: common.UInt8, // #3566
      OpenProtectEnable: common.Bool, // #3578
      OpenCircuitDetectionSuspends: common.Bool, // #3590
      CurrentGear: common.UInt8, // #3602
      ConstantCurrentInflectionPoint: common.UInt8, // #3614
      OpenDetectionVoltage: common.UInt8, // #3626
      PreDriverStrength: common.UInt8, // #3638
      PreDriverMode: common.UInt8, // #3650
      LowGrayCompsentionStrength: common.UInt8, // #3662
      LowGrayCompsentionMode: common.UInt8, // #3674
      DynamicEnergySavingEn1: common.Bool, // #3700
      LineBlankEnhanceModeEn: common.Bool, // #3712
      ParityScanningEnable: common.Bool, // #3724
      CouplingOptimizationSetting: common.UInt8, // #3736
      AshCompensationSetting1: common.UInt8, // #3748
      LowGrayModeEn: common.Bool, // #3760
      AshCompensationSetting2: common.UInt8, // #3772
      OpenCircuitDeteAutoRecoverEnable: common.Bool, // #3784
      OpenCircuitDeteAutoRecoverEnableLev: common.UInt8, // #3796
      OpenCircuitDeteAutoRecoverEnableLevMode: common.UInt8, // #3808
      GclkSelection: common.UInt8, // #3820
      GrayScaleEnhancementEnable: common.Bool,
    }),
  ],
  'ChipCFD555BExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD555BExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD555B.decompiled.cs:3487
 */
export const ChipCFD555BExtendProperty: t.Type<
  ChipCFD555BExtendProperty,
  ChipCFD555BExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD555BExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD555BExtendProperty') }),
  ],
  'ChipCFD555BExtendProperty',
);
export interface ChipCFD555BExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RefreshRate?: number;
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
  AshCompensationSetting1?: number;
  LowGrayModeEn?: boolean;
  AshCompensationSetting2?: number;
  OpenCircuitDeteAutoRecoverEnable?: boolean;
  OpenCircuitDeteAutoRecoverEnableLev?: number;
  OpenCircuitDeteAutoRecoverEnableLevMode?: number;
  GclkSelection?: number;
  GrayScaleEnhancementEnable?: boolean;
}
export type ChipCFD555BExtendPropertyBaseEncoded = ChipCFD555BExtendPropertyBase;
export interface ChipCFD555BExtendProperty extends ChipCFD555BExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD555BExtendProperty';
}
export type ChipCFD555BExtendPropertyEncoded = ChipCFD555BExtendProperty;
