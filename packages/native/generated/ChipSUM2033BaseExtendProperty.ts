import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipSUM2033BaseExtendPropertyBase = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:64096
 */
export const ChipSUM2033BaseExtendProperty = t.intersection(
  [
    ChipSUM2033BaseExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSUM2033BaseExtendProperty') }),
  ],
  'ChipSUM2033BaseExtendProperty',
);
export interface ChipSUM2033BaseExtendProperty extends t.TypeOf<
  typeof ChipSUM2033BaseExtendProperty
> {}
