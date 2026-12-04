import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipMBI524ExtendPropertyBase: t.Type<
  ChipMBI524ExtendPropertyBase,
  ChipMBI524ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      ColorCompensate: common.UInt8_3, // #57212
      LowAshImproveEnable: common.Bool_true,
    }),
    t.partial({
      SetBlanking: common.UInt8, // #57225
      IsAdvancedMode: common.Bool, // #57238
      RedRegValueConfigFirst: common.UInt16, // #57251
      GreenRegValueConfigFirst: common.UInt16, // #57264
      BlueRegValueConfigFirst: common.UInt16, // #57277
      VRedRegValueConfigFirst: common.UInt16,
    }),
  ],
  'ChipMBI524ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI524ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:57182
 */
export const ChipMBI524ExtendProperty: t.Type<
  ChipMBI524ExtendProperty,
  ChipMBI524ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI524ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI524ExtendProperty') }),
  ],
  'ChipMBI524ExtendProperty',
);
export interface ChipMBI524ExtendPropertyBase extends ChipBaseExtendPropey {
  ColorCompensate: number;
  SetBlanking?: number;
  LowAshImproveEnable: boolean;
  IsAdvancedMode?: boolean;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
}
export type ChipMBI524ExtendPropertyBaseEncoded = ChipMBI524ExtendPropertyBase;
export interface ChipMBI524ExtendProperty extends ChipMBI524ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI524ExtendProperty';
}
export type ChipMBI524ExtendPropertyEncoded = ChipMBI524ExtendProperty;
