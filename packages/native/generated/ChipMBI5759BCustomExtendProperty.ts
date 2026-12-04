import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5759BCustomExtendPropertyBase: t.Type<
  ChipMBI5759BCustomExtendPropertyBase,
  ChipMBI5759BCustomExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      ScanData: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({}),
  ],
  'ChipMBI5759BCustomExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5759BCustomExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5759B.decompiled.cs:519
 */
export const ChipMBI5759BCustomExtendProperty: t.Type<
  ChipMBI5759BCustomExtendProperty,
  ChipMBI5759BCustomExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5759BCustomExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5759BCustomExtendProperty') }),
  ],
  'ChipMBI5759BCustomExtendProperty',
);
export interface ChipMBI5759BCustomExtendPropertyBase extends ChipBaseExtendPropey {
  ScanData: number[];
}
export interface ChipMBI5759BCustomExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  ScanData: number[];
}
export interface ChipMBI5759BCustomExtendProperty extends ChipMBI5759BCustomExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5759BCustomExtendProperty';
}
export interface ChipMBI5759BCustomExtendPropertyEncoded extends ChipMBI5759BCustomExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5759BCustomExtendProperty';
}
