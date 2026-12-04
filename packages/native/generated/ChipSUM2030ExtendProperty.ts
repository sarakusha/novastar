import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipSUM2030ExtendPropertyBase: t.Type<
  ChipSUM2030ExtendPropertyBase,
  ChipSUM2030ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsOpenCircuitProtection: common.Bool_true,
    }),
    t.partial({
      IsCustomSecondChipReg: common.Bool, // #62352
      RedRegLowValue: common.UInt8, // #62365
      RedRegHighValue: common.UInt8, // #62378
      GreenRegLowValue: common.UInt8, // #62391
      GreenRegHighValue: common.UInt8, // #62404
      BlueRegLowValue: common.UInt8, // #62417
      BlueRegHighValue: common.UInt8, // #62430
      VRedRegLowValue: common.UInt8, // #62443
      VRedRegHighValue: common.UInt8,
    }),
  ],
  'ChipSUM2030ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSUM2030ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:62331
 */
export const ChipSUM2030ExtendProperty: t.Type<
  ChipSUM2030ExtendProperty,
  ChipSUM2030ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSUM2030ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSUM2030ExtendProperty') }),
  ],
  'ChipSUM2030ExtendProperty',
);
export interface ChipSUM2030ExtendPropertyBase extends ChipBaseExtendPropey {
  IsCustomSecondChipReg?: boolean;
  RedRegLowValue?: number;
  RedRegHighValue?: number;
  GreenRegLowValue?: number;
  GreenRegHighValue?: number;
  BlueRegLowValue?: number;
  BlueRegHighValue?: number;
  VRedRegLowValue?: number;
  VRedRegHighValue?: number;
  IsOpenCircuitProtection: boolean;
}
export type ChipSUM2030ExtendPropertyBaseEncoded = ChipSUM2030ExtendPropertyBase;
export interface ChipSUM2030ExtendProperty extends ChipSUM2030ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSUM2030ExtendProperty';
}
export type ChipSUM2030ExtendPropertyEncoded = ChipSUM2030ExtendProperty;
