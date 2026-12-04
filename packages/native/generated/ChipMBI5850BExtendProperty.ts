import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5850BExtendPropertyBase: t.Type<
  ChipMBI5850BExtendPropertyBase,
  ChipMBI5850BExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #2578
      ChipLibVersion: common.UInt8,
    }),
  ],
  'ChipMBI5850BExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5850BExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5850B.decompiled.cs:2575
 */
export const ChipMBI5850BExtendProperty: t.Type<
  ChipMBI5850BExtendProperty,
  ChipMBI5850BExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5850BExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5850BExtendProperty') }),
  ],
  'ChipMBI5850BExtendProperty',
);
export interface ChipMBI5850BExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipMBI5850BExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegisterArray: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipMBI5850BExtendProperty extends ChipMBI5850BExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5850BExtendProperty';
}
export interface ChipMBI5850BExtendPropertyEncoded extends ChipMBI5850BExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5850BExtendProperty';
}
