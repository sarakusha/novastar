import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSUM2017TDExtendPropertyBase: t.Type<
  ChipSUM2017TDExtendPropertyBase,
  ChipSUM2017TDExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RedRegValueConfigFirst: common.UInt16_29951, // #67489
      GreenRegValueConfigFirst: common.UInt16_29951, // #67502
      BlueRegValueConfigFirst: common.UInt16_29951,
    }),
    t.partial({
      IsAdvancedMode: common.Bool, // #67515
      VRedRegValueConfigFirst: common.UInt16,
    }),
  ],
  'ChipSUM2017TDExtendPropertyBase',
);
/**
 * Codec for {@link ChipSUM2017TDExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:67465
 */
export const ChipSUM2017TDExtendProperty: t.Type<
  ChipSUM2017TDExtendProperty,
  ChipSUM2017TDExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSUM2017TDExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSUM2017TDExtendProperty') }),
  ],
  'ChipSUM2017TDExtendProperty',
);
export interface ChipSUM2017TDExtendPropertyBase extends ChipBaseExtendPropey {
  IsAdvancedMode?: boolean;
  RedRegValueConfigFirst: number;
  GreenRegValueConfigFirst: number;
  BlueRegValueConfigFirst: number;
  VRedRegValueConfigFirst?: number;
}
export interface ChipSUM2017TDExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsAdvancedMode?: boolean;
  RedRegValueConfigFirst: number;
  GreenRegValueConfigFirst: number;
  BlueRegValueConfigFirst: number;
  VRedRegValueConfigFirst?: number;
}
export interface ChipSUM2017TDExtendProperty extends ChipSUM2017TDExtendPropertyBase {
  '@_xsi:type'?: 'ChipSUM2017TDExtendProperty';
}
export interface ChipSUM2017TDExtendPropertyEncoded extends ChipSUM2017TDExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSUM2017TDExtendProperty';
}
