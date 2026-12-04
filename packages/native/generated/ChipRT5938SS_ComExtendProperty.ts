import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipRT5938SS_ComExtendPropertyBase: t.Type<
  ChipRT5938SS_ComExtendPropertyBase,
  ChipRT5938SS_ComExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #2127
      ChipLibVersion: common.UInt8, // #2129
      EliminationLevel: common.UInt8, // #2131
      EliminateEnable: common.Bool, // #2143
      OpenCircuitLevel: common.UInt8, // #2159
      ShortCircuitLevel: common.UInt8, // #2171
      PowerSavingModeEn: common.Bool, // #2183
      SlowOpen: common.Bool, // #2199
      CurrentGain: common.UInt16,
    }),
  ],
  'ChipRT5938SS_ComExtendPropertyBase',
);
/**
 * Codec for {@link ChipRT5938SS_ComExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipRT5938SS_Common.decompiled.cs:2124
 */
export const ChipRT5938SS_ComExtendProperty: t.Type<
  ChipRT5938SS_ComExtendProperty,
  ChipRT5938SS_ComExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipRT5938SS_ComExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipRT5938SS_ComExtendProperty') }),
  ],
  'ChipRT5938SS_ComExtendProperty',
);
export interface ChipRT5938SS_ComExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  EliminationLevel?: number;
  EliminateEnable?: boolean;
  OpenCircuitLevel?: number;
  ShortCircuitLevel?: number;
  PowerSavingModeEn?: boolean;
  SlowOpen?: boolean;
  CurrentGain?: number;
}
export interface ChipRT5938SS_ComExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegisterArray: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  EliminationLevel?: number;
  EliminateEnable?: boolean;
  OpenCircuitLevel?: number;
  ShortCircuitLevel?: number;
  PowerSavingModeEn?: boolean;
  SlowOpen?: boolean;
  CurrentGain?: number;
}
export interface ChipRT5938SS_ComExtendProperty extends ChipRT5938SS_ComExtendPropertyBase {
  '@_xsi:type'?: 'ChipRT5938SS_ComExtendProperty';
}
export interface ChipRT5938SS_ComExtendPropertyEncoded extends ChipRT5938SS_ComExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipRT5938SS_ComExtendProperty';
}
