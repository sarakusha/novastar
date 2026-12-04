import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipSM16318ExtendPropertyBase: t.Type<
  ChipSM16318ExtendPropertyBase,
  ChipSM16318ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_7, // #1927
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16,
    }),
  ],
  'ChipSM16318ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16318ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16318.decompiled.cs:1926
 */
export const ChipSM16318ExtendProperty: t.Type<
  ChipSM16318ExtendProperty,
  ChipSM16318ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16318ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16318ExtendProperty') }),
  ],
  'ChipSM16318ExtendProperty',
);
export interface ChipSM16318ExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  FirstRegValue?: number;
}
export type ChipSM16318ExtendPropertyBaseEncoded = ChipSM16318ExtendPropertyBase;
export interface ChipSM16318ExtendProperty extends ChipSM16318ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16318ExtendProperty';
}
export type ChipSM16318ExtendPropertyEncoded = ChipSM16318ExtendProperty;
