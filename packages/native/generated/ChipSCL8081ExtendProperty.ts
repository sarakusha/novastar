import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipSCL8081ExtendPropertyBase: t.Type<
  ChipSCL8081ExtendPropertyBase,
  ChipSCL8081ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegArray: common.XMLArray(common.UInt32, 'uint'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #856
      ChipLibVersion: common.UInt8, // #858
      Gain: common.Int32,
    }),
  ],
  'ChipSCL8081ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSCL8081ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSCL8081.decompiled.cs:853
 */
export const ChipSCL8081ExtendProperty: t.Type<
  ChipSCL8081ExtendProperty,
  ChipSCL8081ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSCL8081ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSCL8081ExtendProperty') }),
  ],
  'ChipSCL8081ExtendProperty',
);
export interface ChipSCL8081ExtendPropertyBase extends ChipBaseExtendPropey {
  RegArray: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  Gain?: number;
}
export type ChipSCL8081ExtendPropertyBaseEncoded = ChipSCL8081ExtendPropertyBase;
export interface ChipSCL8081ExtendProperty extends ChipSCL8081ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSCL8081ExtendProperty';
}
export type ChipSCL8081ExtendPropertyEncoded = ChipSCL8081ExtendProperty;
