import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipSCL8080ExtendPropertyBase: t.Type<
  ChipSCL8080ExtendPropertyBase,
  ChipSCL8080ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RegValueConfigFirst: common.UInt16, // #315
      RegValueConfigSecond: common.UInt16, // #328
      RegValueConfigThird: common.UInt16, // #341
    }),
  ],
  'ChipSCL8080ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSCL8080ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSCL8080.decompiled.cs:308
 */
export const ChipSCL8080ExtendProperty: t.Type<
  ChipSCL8080ExtendProperty,
  ChipSCL8080ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSCL8080ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSCL8080ExtendProperty') }),
  ],
  'ChipSCL8080ExtendProperty',
);
export interface ChipSCL8080ExtendPropertyBase extends ChipBaseExtendPropey {
  RegValueConfigFirst?: number;
  RegValueConfigSecond?: number;
  RegValueConfigThird?: number;
}
export type ChipSCL8080ExtendPropertyBaseEncoded = ChipSCL8080ExtendPropertyBase;
export interface ChipSCL8080ExtendProperty extends ChipSCL8080ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSCL8080ExtendProperty';
}
export type ChipSCL8080ExtendPropertyEncoded = ChipSCL8080ExtendProperty;
