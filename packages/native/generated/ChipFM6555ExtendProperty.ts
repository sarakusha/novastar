import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6555ExtendPropertyBase: t.Type<
  ChipFM6555ExtendPropertyBase,
  ChipFM6555ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LEN: common.Int32_48, // #1024
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      ShadowEliminationLevel: common.UInt8, // #1028
      ShadowEliminationTime: common.UInt8, // #1040
      LowAshColorCompensation: common.UInt8, // #1052
      LowAshFirstLineDarkCompensationTimeFineTuningEn: common.Bool, // #1064
      LowAshFirstLineDarkCompensation: common.UInt8, // #1076
      LowAshFirstLineDarkCompensationTime: common.UInt8, // #1098
      CouplingOptimization1: common.UInt8, // #1110
      CouplingOptimization2: common.UInt8, // #1122
      CouplingOptimization2_Enable: common.Bool, // #1134
      SlowlyOpen: common.UInt8, // #1146
      InflectionPointVoltage: common.UInt8, // #1158
      CurrentGain: common.UInt16, // #1170
      IsUseNewModule: common.Bool, // #1182
      ChipLibVersion: common.UInt8,
    }),
  ],
  'ChipFM6555ExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6555ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6555.decompiled.cs:1023
 */
export const ChipFM6555ExtendProperty: t.Type<
  ChipFM6555ExtendProperty,
  ChipFM6555ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6555ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6555ExtendProperty') }),
  ],
  'ChipFM6555ExtendProperty',
);
export interface ChipFM6555ExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LEN: number;
  RegisterArray: number[];
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  LowAshColorCompensation?: number;
  LowAshFirstLineDarkCompensationTimeFineTuningEn?: boolean;
  LowAshFirstLineDarkCompensation?: number;
  LowAshFirstLineDarkCompensationTime?: number;
  CouplingOptimization1?: number;
  CouplingOptimization2?: number;
  CouplingOptimization2_Enable?: boolean;
  SlowlyOpen?: number;
  InflectionPointVoltage?: number;
  CurrentGain?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipFM6555ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LEN: number;
  RegisterArray: number[];
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  LowAshColorCompensation?: number;
  LowAshFirstLineDarkCompensationTimeFineTuningEn?: boolean;
  LowAshFirstLineDarkCompensation?: number;
  LowAshFirstLineDarkCompensationTime?: number;
  CouplingOptimization1?: number;
  CouplingOptimization2?: number;
  CouplingOptimization2_Enable?: boolean;
  SlowlyOpen?: number;
  InflectionPointVoltage?: number;
  CurrentGain?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipFM6555ExtendProperty extends ChipFM6555ExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6555ExtendProperty';
}
export interface ChipFM6555ExtendPropertyEncoded extends ChipFM6555ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6555ExtendProperty';
}
