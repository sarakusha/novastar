import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipRT5965ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      FirstReg: common.UInt16, // #988
      SecondReg: common.UInt16, // #990
      ThirdReg: common.UInt16, // #992
      CurrentGain: common.UInt8, // #994
      CouplingEliminationLevel: common.UInt8, // #1006
      CouplingEliminationEn: common.Bool, // #1018
      FirstScanDarkEliminationLevel: common.UInt8, // #1030
      LowCompsentionOne: common.UInt8, // #1042
      LowCompsentionTwo: common.UInt8, // #1054
      GhostEliminationLevel: common.UInt8, // #1066
      ShadowEhancedModeEn: common.Bool, // #1078
      SlowOpen: common.Bool, // #1090
      OpenCircuitDetectionLevel: common.UInt8, // #1102
      PowerSavingModeEn: common.Bool, // #1114
      ChannelPowerSavingModeEn: common.Bool, // #1126
    }),
  ],
  'ChipRT5965ExtendPropertyBase',
);
/**
 * Codec for {@link ChipRT5965ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipRT5965.decompiled.cs:986
 */
export const ChipRT5965ExtendProperty = t.intersection(
  [
    ChipRT5965ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipRT5965ExtendProperty') }),
  ],
  'ChipRT5965ExtendProperty',
);
export interface ChipRT5965ExtendProperty extends t.TypeOf<typeof ChipRT5965ExtendProperty> {}
