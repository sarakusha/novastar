import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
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
      IsUseNewModule: common.Bool, // #2432
      ChipLibVersion: common.UInt8, // #2434
      FirstRegValue: common.Int32, // #2436
      SecondRegValue: common.Int32, // #2438
      CurrentGain: common.UInt8, // #2440
      OutputVolt: common.UInt8, // #2452
      LowGreyColor: common.UInt8, // #2464
      ShadowLevel: common.UInt8, // #2476
      Reserved: common.UInt8,
    }),
  ],
  'ChipHX8932ExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8932ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8932.decompiled.cs:2427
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
export interface ChipHX8932ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipHX8932ExtendProperty extends ChipHX8932ExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8932ExtendProperty';
}
export interface ChipHX8932ExtendPropertyEncoded extends ChipHX8932ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHX8932ExtendProperty';
}
