import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTL3102UDExtendPropertyBase: t.Type<
  ChipTL3102UDExtendPropertyBase,
  ChipTL3102UDExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_7, // #48
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({}),
  ],
  'ChipTL3102UDExtendPropertyBase',
);
/**
 * Codec for {@link ChipTL3102UDExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTL3102UD.decompiled.cs:47
 */
export const ChipTL3102UDExtendProperty: t.Type<
  ChipTL3102UDExtendProperty,
  ChipTL3102UDExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTL3102UDExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTL3102UDExtendProperty') }),
  ],
  'ChipTL3102UDExtendProperty',
);
export interface ChipTL3102UDExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
}
export interface ChipTL3102UDExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RegisterArray: number[];
}
export interface ChipTL3102UDExtendProperty extends ChipTL3102UDExtendPropertyBase {
  '@_xsi:type'?: 'ChipTL3102UDExtendProperty';
}
export interface ChipTL3102UDExtendPropertyEncoded extends ChipTL3102UDExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTL3102UDExtendProperty';
}
