import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipMBI5166ExtendPropertyBase: t.Type<
  ChipMBI5166ExtendPropertyBase,
  ChipMBI5166ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      ColorCompensate: common.UInt8_3,
    }),
    t.partial({
      SetBlanking: common.UInt8,
    }),
  ],
  'ChipMBI5166ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5166ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:62644
 */
export const ChipMBI5166ExtendProperty: t.Type<
  ChipMBI5166ExtendProperty,
  ChipMBI5166ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5166ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5166ExtendProperty') }),
  ],
  'ChipMBI5166ExtendProperty',
);
export interface ChipMBI5166ExtendPropertyBase extends ChipBaseExtendPropey {
  ColorCompensate: number;
  SetBlanking?: number;
}
export type ChipMBI5166ExtendPropertyBaseEncoded = ChipMBI5166ExtendPropertyBase;
export interface ChipMBI5166ExtendProperty extends ChipMBI5166ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5166ExtendProperty';
}
export type ChipMBI5166ExtendPropertyEncoded = ChipMBI5166ExtendProperty;
