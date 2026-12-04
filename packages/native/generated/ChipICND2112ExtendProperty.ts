import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2112ExtendPropertyBase: t.Type<
  ChipICND2112ExtendPropertyBase,
  ChipICND2112ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegFirst: common.withDefault(common.UInt16, 32512), // #45
      RegSecond: common.withDefault(common.UInt16, 14626), // #47
      RegThird: common.withDefault(common.UInt16, 32752),
    }),
    t.partial({}),
  ],
  'ChipICND2112ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2112ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2112.decompiled.cs:44
 */
export const ChipICND2112ExtendProperty: t.Type<
  ChipICND2112ExtendProperty,
  ChipICND2112ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2112ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2112ExtendProperty') }),
  ],
  'ChipICND2112ExtendProperty',
);
export interface ChipICND2112ExtendPropertyBase extends ChipBaseExtendPropey {
  RegFirst: number;
  RegSecond: number;
  RegThird: number;
}
export interface ChipICND2112ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegFirst: number;
  RegSecond: number;
  RegThird: number;
}
export interface ChipICND2112ExtendProperty extends ChipICND2112ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2112ExtendProperty';
}
export interface ChipICND2112ExtendPropertyEncoded extends ChipICND2112ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2112ExtendProperty';
}
