import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5759CustomExtendPropertyBase: t.Type<
  ChipMBI5759CustomExtendPropertyBase,
  ChipMBI5759CustomExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      ScanData: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({}),
  ],
  'ChipMBI5759CustomExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5759CustomExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5759.decompiled.cs:1376
 */
export const ChipMBI5759CustomExtendProperty: t.Type<
  ChipMBI5759CustomExtendProperty,
  ChipMBI5759CustomExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5759CustomExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5759CustomExtendProperty') }),
  ],
  'ChipMBI5759CustomExtendProperty',
);
export interface ChipMBI5759CustomExtendPropertyBase extends ChipBaseExtendPropey {
  ScanData: number[];
}
export interface ChipMBI5759CustomExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  ScanData: number[];
}
export interface ChipMBI5759CustomExtendProperty extends ChipMBI5759CustomExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5759CustomExtendProperty';
}
export interface ChipMBI5759CustomExtendPropertyEncoded extends ChipMBI5759CustomExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5759CustomExtendProperty';
}
