import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipMBI5043ExtendPropertyBase: t.Type<
  ChipMBI5043ExtendPropertyBase,
  ChipMBI5043ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      GCLKShift: common.UInt8, // #57082
      SelectChargeMode: common.UInt8, // #57095
      ColorShiftCompensation: common.UInt8, // #57108
      GCLKRising: common.Bool, // #57121
      EnableCharge: common.Bool, // #57134
    }),
  ],
  'ChipMBI5043ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5043ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:57071
 */
export const ChipMBI5043ExtendProperty: t.Type<
  ChipMBI5043ExtendProperty,
  ChipMBI5043ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5043ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5043ExtendProperty') }),
  ],
  'ChipMBI5043ExtendProperty',
);
export interface ChipMBI5043ExtendPropertyBase extends ChipBaseExtendPropey {
  GCLKShift?: number;
  SelectChargeMode?: number;
  ColorShiftCompensation?: number;
  GCLKRising?: boolean;
  EnableCharge?: boolean;
}
export type ChipMBI5043ExtendPropertyBaseEncoded = ChipMBI5043ExtendPropertyBase;
export interface ChipMBI5043ExtendProperty extends ChipMBI5043ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5043ExtendProperty';
}
export type ChipMBI5043ExtendPropertyEncoded = ChipMBI5043ExtendProperty;
