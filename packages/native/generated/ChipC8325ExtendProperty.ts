import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipC8325ExtendPropertyBase: t.Type<
  ChipC8325ExtendPropertyBase,
  ChipC8325ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #2519
      ChipLibVersion: common.UInt8, // #2521
      RefreshRate: common.UInt8, // #2523
      LowAshEnhanceUniformity: common.UInt8, // #2535
      ChangeLineBlankingLevel: common.UInt8, // #2547
      CouplingBlankingLevel: common.UInt8, // #2559
      OpenProtectEnable: common.Bool, // #2571
      ColumnBlankingInterval: common.UInt8, // #2583
      ParityScanningEnable: common.Bool, // #2595
      CurrentGear: common.UInt8, // #2607
      ConstantCurrentInflectionPoint: common.UInt8, // #2619
      OpenDetectionVoltage: common.UInt8, // #2631
      CouplingOptimizationSetting: common.UInt8, // #2643
      LowGrayCompsentionStrength: common.UInt8, // #2655
      LowGrayCompsentionMode: common.UInt8,
    }),
  ],
  'ChipC8325ExtendPropertyBase',
);
/**
 * Codec for {@link ChipC8325ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipC8325.decompiled.cs:2516
 */
export const ChipC8325ExtendProperty: t.Type<
  ChipC8325ExtendProperty,
  ChipC8325ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [ChipC8325ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('ChipC8325ExtendProperty') })],
  'ChipC8325ExtendProperty',
);
export interface ChipC8325ExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RefreshRate?: number;
  LowAshEnhanceUniformity?: number;
  ChangeLineBlankingLevel?: number;
  CouplingBlankingLevel?: number;
  OpenProtectEnable?: boolean;
  ColumnBlankingInterval?: number;
  ParityScanningEnable?: boolean;
  CurrentGear?: number;
  ConstantCurrentInflectionPoint?: number;
  OpenDetectionVoltage?: number;
  CouplingOptimizationSetting?: number;
  LowGrayCompsentionStrength?: number;
  LowGrayCompsentionMode?: number;
}
export interface ChipC8325ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegisterArray: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RefreshRate?: number;
  LowAshEnhanceUniformity?: number;
  ChangeLineBlankingLevel?: number;
  CouplingBlankingLevel?: number;
  OpenProtectEnable?: boolean;
  ColumnBlankingInterval?: number;
  ParityScanningEnable?: boolean;
  CurrentGear?: number;
  ConstantCurrentInflectionPoint?: number;
  OpenDetectionVoltage?: number;
  CouplingOptimizationSetting?: number;
  LowGrayCompsentionStrength?: number;
  LowGrayCompsentionMode?: number;
}
export interface ChipC8325ExtendProperty extends ChipC8325ExtendPropertyBase {
  '@_xsi:type'?: 'ChipC8325ExtendProperty';
}
export interface ChipC8325ExtendPropertyEncoded extends ChipC8325ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipC8325ExtendProperty';
}
