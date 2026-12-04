import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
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
      IsUseNewModule: common.Bool, // #3544
      ChipLibVersion: common.UInt8, // #3546
      RefreshRate: common.UInt8, // #3548
      LowAshEnhanceUniformity: common.UInt8, // #3560
      OpenLowGrayOptimize: common.Bool, // #3572
      ChangeLineBlankingLevel: common.UInt8, // #3584
      CouplingBlankingLevel: common.UInt8, // #3596
      ColumnBlankingInterval: common.UInt8, // #3608
      CoupledBlankingMode: common.UInt8, // #3620
      LineBreakBlankingMode: common.UInt8, // #3632
      OpenProtectEnable: common.Bool, // #3644
      OpenCircuitDetectionSuspends: common.Bool, // #3656
      CurrentGear: common.UInt8, // #3668
      ConstantCurrentInflectionPoint: common.UInt8, // #3680
      OpenDetectionVoltage: common.UInt8, // #3692
      PreDriverStrength: common.UInt8, // #3704
      PreDriverMode: common.UInt8, // #3716
      LowGrayCompsentionStrength: common.UInt8, // #3728
      LowGrayCompsentionMode: common.UInt8, // #3740
      DynamicEnergySavingEn1: common.Bool, // #3766
      LineBlankEnhanceModeEn: common.Bool, // #3778
      ParityScanningEnable: common.Bool, // #3790
      CouplingOptimizationSetting: common.UInt8, // #3802
      AshCompensationSetting1: common.UInt8, // #3814
      LowGrayModeEn: common.Bool, // #3826
      AshCompensationSetting2: common.UInt8, // #3838
      OpenCircuitDeteAutoRecoverEnable: common.Bool, // #3850
      OpenCircuitDeteAutoRecoverEnableLev: common.UInt8, // #3862
      OpenCircuitDeteAutoRecoverEnableLevMode: common.UInt8, // #3874
      GclkSelection: common.UInt8, // #3886
      GrayScaleEnhancementEnable: common.Bool,
    }),
  ],
  'ChipCFD555BExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD555BExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD555B.decompiled.cs:3541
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
  OpenLowGrayOptimize?: boolean;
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
export interface ChipCFD555BExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegisterArray: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RefreshRate?: number;
  LowAshEnhanceUniformity?: number;
  OpenLowGrayOptimize?: boolean;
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
export interface ChipCFD555BExtendProperty extends ChipCFD555BExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD555BExtendProperty';
}
export interface ChipCFD555BExtendPropertyEncoded extends ChipCFD555BExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD555BExtendProperty';
}
