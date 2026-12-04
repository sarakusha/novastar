import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipSUM2033BaseExtendPropertyBase: t.Type<
  ChipSUM2033BaseExtendPropertyBase,
  ChipSUM2033BaseExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      CompensationLevel: common.UInt8, // #64120
      CompensationMode: common.UInt8, // #64133
      OpenCircuitProtection: common.Bool, // #64146
      CurrentWork: common.Bool, // #64159
      SystemRetainsSecond: common.Int32, // #64172
      ConstantSettings: common.UInt8, // #64185
      CurrentSynchronou: common.UInt8, // #64198
      OpenCircuitCheck: common.UInt8, // #64211
      VanishingMode: common.UInt8, // #64224
      GCLKFrequency: common.UInt8, // #64237
      SystemRetainsThird: common.Int32, // #64250
    }),
  ],
  'ChipSUM2033BaseExtendPropertyBase',
);
/**
 * Codec for {@link ChipSUM2033BaseExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:64097
 */
export const ChipSUM2033BaseExtendProperty: t.Type<
  ChipSUM2033BaseExtendProperty,
  ChipSUM2033BaseExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSUM2033BaseExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSUM2033BaseExtendProperty') }),
  ],
  'ChipSUM2033BaseExtendProperty',
);
export interface ChipSUM2033BaseExtendPropertyBase extends ChipBaseExtendPropey {
  CompensationLevel?: number;
  CompensationMode?: number;
  OpenCircuitProtection?: boolean;
  CurrentWork?: boolean;
  SystemRetainsSecond?: number;
  ConstantSettings?: number;
  CurrentSynchronou?: number;
  OpenCircuitCheck?: number;
  VanishingMode?: number;
  GCLKFrequency?: number;
  SystemRetainsThird?: number;
}
export type ChipSUM2033BaseExtendPropertyBaseEncoded = ChipSUM2033BaseExtendPropertyBase;
export interface ChipSUM2033BaseExtendProperty extends ChipSUM2033BaseExtendPropertyBase {
  '@_xsi:type'?: 'ChipSUM2033BaseExtendProperty';
}
export type ChipSUM2033BaseExtendPropertyEncoded = ChipSUM2033BaseExtendProperty;
