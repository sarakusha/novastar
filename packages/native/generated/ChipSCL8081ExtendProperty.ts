import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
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
      IsUseNewModule: common.Bool, // #857
      ChipLibVersion: common.UInt8, // #859
      Gain: common.Int32,
    }),
  ],
  'ChipSCL8081ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSCL8081ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSCL8081.decompiled.cs:854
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
export interface ChipSCL8081ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegArray: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  Gain?: number;
}
export interface ChipSCL8081ExtendProperty extends ChipSCL8081ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSCL8081ExtendProperty';
}
export interface ChipSCL8081ExtendPropertyEncoded extends ChipSCL8081ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSCL8081ExtendProperty';
}
