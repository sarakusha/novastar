import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipNT27002SExtendPropertyBase: t.Type<
  ChipNT27002SExtendPropertyBase,
  ChipNT27002SExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_196, // #923
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #927
      SecondRegValue: common.UInt16,
    }),
  ],
  'ChipNT27002SExtendPropertyBase',
);
/**
 * Codec for {@link ChipNT27002SExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipNT27002S.decompiled.cs:920
 */
export const ChipNT27002SExtendProperty: t.Type<
  ChipNT27002SExtendProperty,
  ChipNT27002SExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipNT27002SExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipNT27002SExtendProperty') }),
  ],
  'ChipNT27002SExtendProperty',
);
export interface ChipNT27002SExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  FirstRegValue?: number;
  SecondRegValue?: number;
}
export type ChipNT27002SExtendPropertyBaseEncoded = ChipNT27002SExtendPropertyBase;
export interface ChipNT27002SExtendProperty extends ChipNT27002SExtendPropertyBase {
  '@_xsi:type'?: 'ChipNT27002SExtendProperty';
}
export type ChipNT27002SExtendPropertyEncoded = ChipNT27002SExtendProperty;
