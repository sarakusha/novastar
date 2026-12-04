import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipICND2126ExtendPropertyBase: t.Type<
  ChipICND2126ExtendPropertyBase,
  ChipICND2126ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      FirstRegValue: common.UInt16, // #1220
      SecondRegValue: common.UInt16, // #1222
      ShortDetection: common.UInt8, // #1224
      ErrorSurvey_OnTime: common.Bool, // #1236
      SavingPowerMode: common.UInt8, // #1248
      CurrentGain: common.UInt16, // #1269
      ShadowEliminationEn: common.Bool, // #1281
      InflectionPiont: common.UInt8, // #1293
      ShadowEliminationElectric: common.UInt8, // #1305
    }),
  ],
  'ChipICND2126ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2126ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICN2126.decompiled.cs:1217
 */
export const ChipICND2126ExtendProperty: t.Type<
  ChipICND2126ExtendProperty,
  ChipICND2126ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2126ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2126ExtendProperty') }),
  ],
  'ChipICND2126ExtendProperty',
);
export interface ChipICND2126ExtendPropertyBase extends ChipBaseExtendPropey {
  FirstRegValue?: number;
  SecondRegValue?: number;
  ShortDetection?: number;
  ErrorSurvey_OnTime?: boolean;
  SavingPowerMode?: number;
  CurrentGain?: number;
  ShadowEliminationEn?: boolean;
  InflectionPiont?: number;
  ShadowEliminationElectric?: number;
}
export type ChipICND2126ExtendPropertyBaseEncoded = ChipICND2126ExtendPropertyBase;
export interface ChipICND2126ExtendProperty extends ChipICND2126ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2126ExtendProperty';
}
export type ChipICND2126ExtendPropertyEncoded = ChipICND2126ExtendProperty;
