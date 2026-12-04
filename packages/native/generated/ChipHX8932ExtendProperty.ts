import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipHX8932ExtendPropertyBase: t.Type<
  ChipHX8932ExtendPropertyBase,
  ChipHX8932ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #2375
      ChipLibVersion: common.UInt8, // #2377
      FirstRegValue: common.Int32, // #2379
      SecondRegValue: common.Int32, // #2381
      CurrentGain: common.UInt8, // #2383
      OutputVolt: common.UInt8, // #2395
      LowGreyColor: common.UInt8, // #2407
      ShadowLevel: common.UInt8, // #2419
      Reserved: common.UInt8,
    }),
  ],
  'ChipHX8932ExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8932ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8932.decompiled.cs:2368
 */
export const ChipHX8932ExtendProperty: t.Type<
  ChipHX8932ExtendProperty,
  ChipHX8932ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHX8932ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8932ExtendProperty') }),
  ],
  'ChipHX8932ExtendProperty',
);
export interface ChipHX8932ExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstRegValue?: number;
  SecondRegValue?: number;
  CurrentGain?: number;
  OutputVolt?: number;
  LowGreyColor?: number;
  ShadowLevel?: number;
  Reserved?: number;
}
export type ChipHX8932ExtendPropertyBaseEncoded = ChipHX8932ExtendPropertyBase;
export interface ChipHX8932ExtendProperty extends ChipHX8932ExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8932ExtendProperty';
}
export type ChipHX8932ExtendPropertyEncoded = ChipHX8932ExtendProperty;
