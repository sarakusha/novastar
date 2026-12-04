import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP5125HCommonExtendPropertyBase: t.Type<
  ChipDP5125HCommonExtendPropertyBase,
  ChipDP5125HCommonExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      FirstRegValue: common.UInt16, // #49
      CurrentGain: common.UInt16, // #51
    }),
  ],
  'ChipDP5125HCommonExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP5125HCommonExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP5125HCommon.decompiled.cs:48
 */
export const ChipDP5125HCommonExtendProperty: t.Type<
  ChipDP5125HCommonExtendProperty,
  ChipDP5125HCommonExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP5125HCommonExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP5125HCommonExtendProperty') }),
  ],
  'ChipDP5125HCommonExtendProperty',
);
export interface ChipDP5125HCommonExtendPropertyBase extends ChipBaseExtendPropey {
  FirstRegValue?: number;
  CurrentGain?: number;
}
export interface ChipDP5125HCommonExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  FirstRegValue?: number;
  CurrentGain?: number;
}
export interface ChipDP5125HCommonExtendProperty extends ChipDP5125HCommonExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP5125HCommonExtendProperty';
}
export interface ChipDP5125HCommonExtendPropertyEncoded extends ChipDP5125HCommonExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP5125HCommonExtendProperty';
}
