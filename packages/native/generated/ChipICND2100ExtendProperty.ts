import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipICND2100ExtendPropertyBase: t.Type<
  ChipICND2100ExtendPropertyBase,
  ChipICND2100ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      TurningPointVoltage: common.Int32_7, // #750
      RedRegValueConfigFirst: common.UInt16_23, // #763
      GreenRegValueConfigFirst: common.UInt16_23, // #776
      BlueRegValueConfigFirst: common.UInt16_23, // #789
      VRedRegValueConfigFirst: common.UInt16_23,
    }),
    t.partial({
      IsAdvanceModel: common.Bool, // #725
      IsEliminateShadow: common.Bool,
    }),
  ],
  'ChipICND2100ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2100ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2100.decompiled.cs:709
 */
export const ChipICND2100ExtendProperty: t.Type<
  ChipICND2100ExtendProperty,
  ChipICND2100ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2100ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2100ExtendProperty') }),
  ],
  'ChipICND2100ExtendProperty',
);
export interface ChipICND2100ExtendPropertyBase extends ChipBaseExtendPropey {
  IsAdvanceModel?: boolean;
  IsEliminateShadow?: boolean;
  TurningPointVoltage: number;
  RedRegValueConfigFirst: number;
  GreenRegValueConfigFirst: number;
  BlueRegValueConfigFirst: number;
  VRedRegValueConfigFirst: number;
}
export type ChipICND2100ExtendPropertyBaseEncoded = ChipICND2100ExtendPropertyBase;
export interface ChipICND2100ExtendProperty extends ChipICND2100ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2100ExtendProperty';
}
export type ChipICND2100ExtendPropertyEncoded = ChipICND2100ExtendProperty;
