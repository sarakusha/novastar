import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTL3103UDExtendPropertyBase: t.Type<
  ChipTL3103UDExtendPropertyBase,
  ChipTL3103UDExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_15, // #969
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({}),
  ],
  'ChipTL3103UDExtendPropertyBase',
);
/**
 * Codec for {@link ChipTL3103UDExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTL3103UD.decompiled.cs:968
 */
export const ChipTL3103UDExtendProperty: t.Type<
  ChipTL3103UDExtendProperty,
  ChipTL3103UDExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTL3103UDExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTL3103UDExtendProperty') }),
  ],
  'ChipTL3103UDExtendProperty',
);
export interface ChipTL3103UDExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
}
export interface ChipTL3103UDExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RegisterArray: number[];
}
export interface ChipTL3103UDExtendProperty extends ChipTL3103UDExtendPropertyBase {
  '@_xsi:type'?: 'ChipTL3103UDExtendProperty';
}
export interface ChipTL3103UDExtendPropertyEncoded extends ChipTL3103UDExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTL3103UDExtendProperty';
}
