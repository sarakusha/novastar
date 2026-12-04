import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipC8325ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #2441
      ChipLibVersion: common.UInt8, // #2443
      RefreshRate: common.UInt8, // #2445
      LowAshEnhanceUniformity: common.UInt8, // #2457
      ChangeLineBlankingLevel: common.UInt8, // #2469
      CouplingBlankingLevel: common.UInt8, // #2481
      OpenProtectEnable: common.Bool, // #2493
      ColumnBlankingInterval: common.UInt8, // #2505
      ParityScanningEnable: common.Bool, // #2517
      CurrentGear: common.UInt8, // #2529
      ConstantCurrentInflectionPoint: common.UInt8, // #2541
      OpenDetectionVoltage: common.UInt8, // #2553
      CouplingOptimizationSetting: common.UInt8, // #2565
      LowGrayCompsentionStrength: common.UInt8, // #2577
      LowGrayCompsentionMode: common.UInt8,
    }),
  ],
  'ChipC8325ExtendPropertyBase',
);
/**
 * Codec for {@link ChipC8325ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipC8325.decompiled.cs:2436
 */
export const ChipC8325ExtendProperty = t.intersection(
  [ChipC8325ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('ChipC8325ExtendProperty') })],
  'ChipC8325ExtendProperty',
);
export interface ChipC8325ExtendProperty extends t.TypeOf<typeof ChipC8325ExtendProperty> {}
