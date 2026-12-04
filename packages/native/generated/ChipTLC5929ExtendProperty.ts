import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTLC5929ExtendPropertyBase: t.Type<
  ChipTLC5929ExtendPropertyBase,
  ChipTLC5929ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IDMWorkTime: common.UInt8_3,
    }),
    t.partial({
      IsPowerMode: common.Bool, // #62965
      IDMWorkCurrent: common.UInt8, // #62991
      InspectionType: common.UInt8,
    }),
  ],
  'ChipTLC5929ExtendPropertyBase',
);
/**
 * Codec for {@link ChipTLC5929ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:62956
 */
export const ChipTLC5929ExtendProperty: t.Type<
  ChipTLC5929ExtendProperty,
  ChipTLC5929ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTLC5929ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTLC5929ExtendProperty') }),
  ],
  'ChipTLC5929ExtendProperty',
);
export interface ChipTLC5929ExtendPropertyBase extends ChipBaseExtendPropey {
  IsPowerMode?: boolean;
  IDMWorkCurrent?: number;
  IDMWorkTime: number;
  InspectionType?: number;
}
export interface ChipTLC5929ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsPowerMode?: boolean;
  IDMWorkCurrent?: number;
  IDMWorkTime: number;
  InspectionType?: number;
}
export interface ChipTLC5929ExtendProperty extends ChipTLC5929ExtendPropertyBase {
  '@_xsi:type'?: 'ChipTLC5929ExtendProperty';
}
export interface ChipTLC5929ExtendPropertyEncoded extends ChipTLC5929ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTLC5929ExtendProperty';
}
