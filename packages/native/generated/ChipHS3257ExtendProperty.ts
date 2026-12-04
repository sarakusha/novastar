import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHS3257ExtendPropertyBase: t.Type<
  ChipHS3257ExtendPropertyBase,
  ChipHS3257ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RegFirst: common.UInt16, // #796
      RegSecond: common.UInt16, // #798
      RegThird: common.UInt16, // #800
      RegFourth: common.UInt16, // #802
      IsUseNewModule: common.Bool, // #947
      ChipLibVersion: common.UInt8, // #949
    }),
  ],
  'ChipHS3257ExtendPropertyBase',
);
/**
 * Codec for {@link ChipHS3257ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHS3257.decompiled.cs:795
 */
export const ChipHS3257ExtendProperty: t.Type<
  ChipHS3257ExtendProperty,
  ChipHS3257ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHS3257ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHS3257ExtendProperty') }),
  ],
  'ChipHS3257ExtendProperty',
);
export interface ChipHS3257ExtendPropertyBase extends ChipBaseExtendPropey {
  RegFirst?: number;
  RegSecond?: number;
  RegThird?: number;
  RegFourth?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipHS3257ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegFirst?: number;
  RegSecond?: number;
  RegThird?: number;
  RegFourth?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipHS3257ExtendProperty extends ChipHS3257ExtendPropertyBase {
  '@_xsi:type'?: 'ChipHS3257ExtendProperty';
}
export interface ChipHS3257ExtendPropertyEncoded extends ChipHS3257ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHS3257ExtendProperty';
}
