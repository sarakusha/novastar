import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipFM6565ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LEN: common.Int32_48, // #1034
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      ShadowEliminationLevel: common.UInt8, // #1038
      ShadowEliminationTime: common.UInt8, // #1050
      LowAshColorCompensation: common.UInt8, // #1062
      LowAshFirstLineDarkCompensationTimeFineTuningEn: common.Bool, // #1074
      LowAshFirstLineDarkCompensation: common.UInt8, // #1086
      LowAshFirstLineDarkCompensationTime: common.UInt8, // #1108
      CouplingOptimization1: common.UInt8, // #1120
      CouplingOptimization2: common.UInt8, // #1132
      CouplingOptimization2_Enable: common.Bool, // #1144
      SlowlyOpen: common.UInt8, // #1156
      InflectionPointVoltage: common.UInt8, // #1168
      CurrentGain: common.UInt16, // #1180
      IsUseNewModule: common.Bool, // #1192
      ChipLibVersion: common.UInt8,
    }),
  ],
  'ChipFM6565ExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6565ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6565.decompiled.cs:1031
 */
export const ChipFM6565ExtendProperty = t.intersection(
  [
    ChipFM6565ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6565ExtendProperty') }),
  ],
  'ChipFM6565ExtendProperty',
);
export interface ChipFM6565ExtendProperty extends t.TypeOf<typeof ChipFM6565ExtendProperty> {}
