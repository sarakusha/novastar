import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDM413ExtendPropertyBase: t.Type<
  ChipDM413ExtendPropertyBase,
  ChipDM413ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      FirstReg: common.UInt16, // #41
      IsUseNewModule: common.Bool, // #43
      ChipLibVersion: common.UInt8, // #45
    }),
  ],
  'ChipDM413ExtendPropertyBase',
);
/**
 * Codec for {@link ChipDM413ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDM413.decompiled.cs:40
 */
export const ChipDM413ExtendProperty: t.Type<
  ChipDM413ExtendProperty,
  ChipDM413ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [ChipDM413ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('ChipDM413ExtendProperty') })],
  'ChipDM413ExtendProperty',
);
export interface ChipDM413ExtendPropertyBase extends ChipBaseExtendPropey {
  FirstReg?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipDM413ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  FirstReg?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipDM413ExtendProperty extends ChipDM413ExtendPropertyBase {
  '@_xsi:type'?: 'ChipDM413ExtendProperty';
}
export interface ChipDM413ExtendPropertyEncoded extends ChipDM413ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDM413ExtendProperty';
}
