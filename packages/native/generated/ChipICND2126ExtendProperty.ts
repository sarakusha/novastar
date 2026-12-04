import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2126ExtendPropertyBase: t.Type<
  ChipICND2126ExtendPropertyBase,
  ChipICND2126ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      FirstRegValue: common.UInt16, // #1234
      SecondRegValue: common.UInt16, // #1236
      ShortDetection: common.UInt8, // #1238
      ErrorSurvey_OnTime: common.Bool, // #1250
      SavingPowerMode: common.UInt8, // #1262
      CurrentGain: common.UInt16, // #1283
      ShadowEliminationEn: common.Bool, // #1295
      InflectionPiont: common.UInt8, // #1307
      ShadowEliminationElectric: common.UInt8, // #1319
    }),
  ],
  'ChipICND2126ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2126ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICN2126.decompiled.cs:1233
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
export interface ChipICND2126ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipICND2126ExtendProperty extends ChipICND2126ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2126ExtendProperty';
}
export interface ChipICND2126ExtendPropertyEncoded extends ChipICND2126ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2126ExtendProperty';
}
