import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5043ExtendPropertyBase: t.Type<
  ChipMBI5043ExtendPropertyBase,
  ChipMBI5043ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      GCLKShift: common.UInt8, // #59473
      SelectChargeMode: common.UInt8, // #59486
      ColorShiftCompensation: common.UInt8, // #59499
      GCLKRising: common.Bool, // #59512
      EnableCharge: common.Bool, // #59525
    }),
  ],
  'ChipMBI5043ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5043ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:59462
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
export interface ChipMBI5043ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  GCLKShift?: number;
  SelectChargeMode?: number;
  ColorShiftCompensation?: number;
  GCLKRising?: boolean;
  EnableCharge?: boolean;
}
export interface ChipMBI5043ExtendProperty extends ChipMBI5043ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5043ExtendProperty';
}
export interface ChipMBI5043ExtendPropertyEncoded extends ChipMBI5043ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5043ExtendProperty';
}
