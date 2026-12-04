import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSUM2033BaseExtendPropertyBase: t.Type<
  ChipSUM2033BaseExtendPropertyBase,
  ChipSUM2033BaseExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      CompensationLevel: common.UInt8, // #66511
      CompensationMode: common.UInt8, // #66524
      OpenCircuitProtection: common.Bool, // #66537
      CurrentWork: common.Bool, // #66550
      SystemRetainsSecond: common.Int32, // #66563
      ConstantSettings: common.UInt8, // #66576
      CurrentSynchronou: common.UInt8, // #66589
      OpenCircuitCheck: common.UInt8, // #66602
      VanishingMode: common.UInt8, // #66615
      GCLKFrequency: common.UInt8, // #66628
      SystemRetainsThird: common.Int32, // #66641
    }),
  ],
  'ChipSUM2033BaseExtendPropertyBase',
);
/**
 * Codec for {@link ChipSUM2033BaseExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:66488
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
export interface ChipSUM2033BaseExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipSUM2033BaseExtendProperty extends ChipSUM2033BaseExtendPropertyBase {
  '@_xsi:type'?: 'ChipSUM2033BaseExtendProperty';
}
export interface ChipSUM2033BaseExtendPropertyEncoded extends ChipSUM2033BaseExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSUM2033BaseExtendProperty';
}
