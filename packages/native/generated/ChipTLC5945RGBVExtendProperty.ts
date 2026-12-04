import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipTLC5945RGBVExtendPropertyBase: t.Type<
  ChipTLC5945RGBVExtendPropertyBase,
  ChipTLC5945RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #947
      ChipLibVersion: common.UInt8, // #949
    }),
  ],
  'ChipTLC5945RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipTLC5945RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTLC5945.decompiled.cs:946
 */
export const ChipTLC5945RGBVExtendProperty: t.Type<
  ChipTLC5945RGBVExtendProperty,
  ChipTLC5945RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTLC5945RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTLC5945RGBVExtendProperty') }),
  ],
  'ChipTLC5945RGBVExtendProperty',
);
export interface ChipTLC5945RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export type ChipTLC5945RGBVExtendPropertyBaseEncoded = ChipTLC5945RGBVExtendPropertyBase;
export interface ChipTLC5945RGBVExtendProperty extends ChipTLC5945RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipTLC5945RGBVExtendProperty';
}
export type ChipTLC5945RGBVExtendPropertyEncoded = ChipTLC5945RGBVExtendProperty;
