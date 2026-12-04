import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5034BExtendPropertyBase: t.Type<
  ChipMBI5034BExtendPropertyBase,
  ChipMBI5034BExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      FirstRegValue: common.UInt16, // #1224
      CurrentGain: common.UInt16, // #1226
    }),
  ],
  'ChipMBI5034BExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5034BExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5034B.decompiled.cs:1223
 */
export const ChipMBI5034BExtendProperty: t.Type<
  ChipMBI5034BExtendProperty,
  ChipMBI5034BExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5034BExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5034BExtendProperty') }),
  ],
  'ChipMBI5034BExtendProperty',
);
export interface ChipMBI5034BExtendPropertyBase extends ChipBaseExtendPropey {
  FirstRegValue?: number;
  CurrentGain?: number;
}
export interface ChipMBI5034BExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  FirstRegValue?: number;
  CurrentGain?: number;
}
export interface ChipMBI5034BExtendProperty extends ChipMBI5034BExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5034BExtendProperty';
}
export interface ChipMBI5034BExtendPropertyEncoded extends ChipMBI5034BExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5034BExtendProperty';
}
