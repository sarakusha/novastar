import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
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
      IsCustomSecondChipReg: common.Bool, // #64743
      RedRegLowValue: common.UInt8, // #64756
      RedRegHighValue: common.UInt8, // #64769
      GreenRegLowValue: common.UInt8, // #64782
      GreenRegHighValue: common.UInt8, // #64795
      BlueRegLowValue: common.UInt8, // #64808
      BlueRegHighValue: common.UInt8, // #64821
      VRedRegLowValue: common.UInt8, // #64834
      VRedRegHighValue: common.UInt8,
    }),
  ],
  'ChipSUM2030ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSUM2030ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:64722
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
export interface ChipSUM2030ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipSUM2030ExtendProperty extends ChipSUM2030ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSUM2030ExtendProperty';
}
export interface ChipSUM2030ExtendPropertyEncoded extends ChipSUM2030ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSUM2030ExtendProperty';
}
