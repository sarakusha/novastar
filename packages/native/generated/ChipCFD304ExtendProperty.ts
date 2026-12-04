import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD304ExtendPropertyBase: t.Type<
  ChipCFD304ExtendPropertyBase,
  ChipCFD304ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #957
      ChipLibVersion: common.UInt8,
    }),
  ],
  'ChipCFD304ExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD304ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD304.decompiled.cs:954
 */
export const ChipCFD304ExtendProperty: t.Type<
  ChipCFD304ExtendProperty,
  ChipCFD304ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD304ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD304ExtendProperty') }),
  ],
  'ChipCFD304ExtendProperty',
);
export interface ChipCFD304ExtendPropertyBase extends ChipBaseExtendPropey {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RegisterArray: number[];
}
export interface ChipCFD304ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RegisterArray: number[];
}
export interface ChipCFD304ExtendProperty extends ChipCFD304ExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD304ExtendProperty';
}
export interface ChipCFD304ExtendPropertyEncoded extends ChipCFD304ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD304ExtendProperty';
}
