import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipGW6808ExtendPropertyBase: t.Type<
  ChipGW6808ExtendPropertyBase,
  ChipGW6808ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      ConfigValue7: common.withDefault(common.Int32, 67), // #64244
      ConfigValue8: common.Int32_3, // #64257
      ConfigValue9: common.Int32_1, // #64361
      ConfigValue17: common.Int32_10, // #64374
      ConfigValue18: common.Int32_13, // #64387
      ConfigValue19: common.Int32_18, // #64400
      ConfigValue20: common.Int32_25, // #64413
      ConfigValue21: common.Int32_32, // #64426
      ConfigValue22: common.withDefault(common.Int32, 72), // #64439
      ConfigValue23: common.Int32_137, // #64452
      ConfigValue24: common.Int32_137, // #64465
      ConfigValue25: common.Int32_137, // #64478
      ConfigValue26: common.Int32_137, // #64491
      ConfigValue27: common.Int32_137, // #64504
      ConfigValue28: common.Int32_137, // #64517
      ConfigValue29: common.Int32_140, // #64530
      ConfigValue30: common.Int32_140, // #64543
      ConfigValue31: common.Int32_140, // #64556
      ConfigValue32: common.withDefault(common.Int32, 156), // #64569
      RedResistanceValue: common.withDefault(common.Int32, 2200), // #64582
      GreenResistanceValue: common.Int32_3300, // #64595
      BlueResistanceValue: common.Int32_3300,
    }),
    t.partial({
      IsAdvancedMode: common.Bool, // #64142
      ConfigArray: common.Base64, // #64154
      ConfigValue1: common.Int32, // #64166
      ConfigValue2: common.Int32, // #64179
      ConfigValue3: common.Int32, // #64192
      ConfigValue4: common.Int32, // #64205
      ConfigValue5: common.Int32, // #64218
      ConfigValue6: common.Int32, // #64270
      ConfigValue10: common.Int32, // #64283
      ConfigValue11: common.Int32, // #64296
      ConfigValue12: common.Int32, // #64309
      ConfigValue13: common.Int32, // #64322
      ConfigValue14: common.Int32, // #64335
      ConfigValue15: common.Int32, // #64348
      ConfigValue16: common.Int32,
    }),
  ],
  'ChipGW6808ExtendPropertyBase',
);
/**
 * Codec for {@link ChipGW6808ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:64067
 */
export const ChipGW6808ExtendProperty: t.Type<
  ChipGW6808ExtendProperty,
  ChipGW6808ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipGW6808ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipGW6808ExtendProperty') }),
  ],
  'ChipGW6808ExtendProperty',
);
export interface ChipGW6808ExtendPropertyBase extends ChipBaseExtendPropey {
  IsAdvancedMode?: boolean;
  ConfigArray?: Uint8Array;
  ConfigValue1?: number;
  ConfigValue2?: number;
  ConfigValue3?: number;
  ConfigValue4?: number;
  ConfigValue5?: number;
  ConfigValue6?: number;
  ConfigValue7: number;
  ConfigValue8: number;
  ConfigValue9: number;
  ConfigValue10?: number;
  ConfigValue11?: number;
  ConfigValue12?: number;
  ConfigValue13?: number;
  ConfigValue14?: number;
  ConfigValue15?: number;
  ConfigValue16?: number;
  ConfigValue17: number;
  ConfigValue18: number;
  ConfigValue19: number;
  ConfigValue20: number;
  ConfigValue21: number;
  ConfigValue22: number;
  ConfigValue23: number;
  ConfigValue24: number;
  ConfigValue25: number;
  ConfigValue26: number;
  ConfigValue27: number;
  ConfigValue28: number;
  ConfigValue29: number;
  ConfigValue30: number;
  ConfigValue31: number;
  ConfigValue32: number;
  RedResistanceValue: number;
  GreenResistanceValue: number;
  BlueResistanceValue: number;
}
export interface ChipGW6808ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsAdvancedMode?: boolean;
  ConfigArray?: string;
  ConfigValue1?: number;
  ConfigValue2?: number;
  ConfigValue3?: number;
  ConfigValue4?: number;
  ConfigValue5?: number;
  ConfigValue6?: number;
  ConfigValue7: number;
  ConfigValue8: number;
  ConfigValue9: number;
  ConfigValue10?: number;
  ConfigValue11?: number;
  ConfigValue12?: number;
  ConfigValue13?: number;
  ConfigValue14?: number;
  ConfigValue15?: number;
  ConfigValue16?: number;
  ConfigValue17: number;
  ConfigValue18: number;
  ConfigValue19: number;
  ConfigValue20: number;
  ConfigValue21: number;
  ConfigValue22: number;
  ConfigValue23: number;
  ConfigValue24: number;
  ConfigValue25: number;
  ConfigValue26: number;
  ConfigValue27: number;
  ConfigValue28: number;
  ConfigValue29: number;
  ConfigValue30: number;
  ConfigValue31: number;
  ConfigValue32: number;
  RedResistanceValue: number;
  GreenResistanceValue: number;
  BlueResistanceValue: number;
}
export interface ChipGW6808ExtendProperty extends ChipGW6808ExtendPropertyBase {
  '@_xsi:type'?: 'ChipGW6808ExtendProperty';
}
export interface ChipGW6808ExtendPropertyEncoded extends ChipGW6808ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipGW6808ExtendProperty';
}
