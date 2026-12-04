import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCNS7153ExtendPropertyBase: t.Type<
  ChipCNS7153ExtendPropertyBase,
  ChipCNS7153ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegFirst: common.UInt16_8048, // #1582
      RegSecond: common.UInt16_31615, // #1584
      RegThird: common.UInt16_18183, // #1586
      RegFourth: common.UInt16_256,
    }),
    t.partial({}),
  ],
  'ChipCNS7153ExtendPropertyBase',
);
/**
 * Codec for {@link ChipCNS7153ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCNS7153.decompiled.cs:1581
 */
export const ChipCNS7153ExtendProperty: t.Type<
  ChipCNS7153ExtendProperty,
  ChipCNS7153ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCNS7153ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCNS7153ExtendProperty') }),
  ],
  'ChipCNS7153ExtendProperty',
);
export interface ChipCNS7153ExtendPropertyBase extends ChipBaseExtendPropey {
  RegFirst: number;
  RegSecond: number;
  RegThird: number;
  RegFourth: number;
}
export interface ChipCNS7153ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegFirst: number;
  RegSecond: number;
  RegThird: number;
  RegFourth: number;
}
export interface ChipCNS7153ExtendProperty extends ChipCNS7153ExtendPropertyBase {
  '@_xsi:type'?: 'ChipCNS7153ExtendProperty';
}
export interface ChipCNS7153ExtendPropertyEncoded extends ChipCNS7153ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCNS7153ExtendProperty';
}
