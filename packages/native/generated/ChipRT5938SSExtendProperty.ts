import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipRT5938SSExtendPropertyBase: t.Type<
  ChipRT5938SSExtendPropertyBase,
  ChipRT5938SSExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #4211
      ChipLibVersion: common.UInt8, // #4213
      EliminationLevel: common.UInt8, // #4215
      EliminateEnable: common.Bool, // #4227
      OpenCircuitLevel: common.UInt8, // #4239
      ShortCircuitLevel: common.UInt8, // #4251
      SlowOpen: common.Bool, // #4263
      PowerSavingModeEn: common.Bool, // #4275
      CurrentGain: common.UInt16,
    }),
  ],
  'ChipRT5938SSExtendPropertyBase',
);
/**
 * Codec for {@link ChipRT5938SSExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipRT5938SS.decompiled.cs:4208
 */
export const ChipRT5938SSExtendProperty: t.Type<
  ChipRT5938SSExtendProperty,
  ChipRT5938SSExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipRT5938SSExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipRT5938SSExtendProperty') }),
  ],
  'ChipRT5938SSExtendProperty',
);
export interface ChipRT5938SSExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  EliminationLevel?: number;
  EliminateEnable?: boolean;
  OpenCircuitLevel?: number;
  ShortCircuitLevel?: number;
  SlowOpen?: boolean;
  PowerSavingModeEn?: boolean;
  CurrentGain?: number;
}
export interface ChipRT5938SSExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegisterArray: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  EliminationLevel?: number;
  EliminateEnable?: boolean;
  OpenCircuitLevel?: number;
  ShortCircuitLevel?: number;
  SlowOpen?: boolean;
  PowerSavingModeEn?: boolean;
  CurrentGain?: number;
}
export interface ChipRT5938SSExtendProperty extends ChipRT5938SSExtendPropertyBase {
  '@_xsi:type'?: 'ChipRT5938SSExtendProperty';
}
export interface ChipRT5938SSExtendPropertyEncoded extends ChipRT5938SSExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipRT5938SSExtendProperty';
}
