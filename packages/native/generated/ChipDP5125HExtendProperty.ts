import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP5125HExtendPropertyBase: t.Type<
  ChipDP5125HExtendPropertyBase,
  ChipDP5125HExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      FirstRegValue: common.UInt16, // #51
      CurrentGain: common.UInt16, // #53
    }),
  ],
  'ChipDP5125HExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP5125HExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP5125H.decompiled.cs:50
 */
export const ChipDP5125HExtendProperty: t.Type<
  ChipDP5125HExtendProperty,
  ChipDP5125HExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP5125HExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP5125HExtendProperty') }),
  ],
  'ChipDP5125HExtendProperty',
);
export interface ChipDP5125HExtendPropertyBase extends ChipBaseExtendPropey {
  FirstRegValue?: number;
  CurrentGain?: number;
}
export interface ChipDP5125HExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  FirstRegValue?: number;
  CurrentGain?: number;
}
export interface ChipDP5125HExtendProperty extends ChipDP5125HExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP5125HExtendProperty';
}
export interface ChipDP5125HExtendPropertyEncoded extends ChipDP5125HExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP5125HExtendProperty';
}
