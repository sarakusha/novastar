import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipSM16369ExtendProperty } from './ChipSM16369ExtendProperty'; // import
export const ChipSM16369RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsAdvancedMode: common.Bool_true, // #1261
      CurrentGainGrade: common.UInt8_2,
    }),
    t.partial({
      RedExtendProperty: ChipSM16369ExtendProperty, // #1203
      GreenExtendProperty: ChipSM16369ExtendProperty, // #1205
      BlueExtendProperty: ChipSM16369ExtendProperty, // #1207
      VRedExtendProperty: ChipSM16369ExtendProperty, // #1209
      IsUseNewModule: common.Bool, // #1221
      ScanCount: common.UInt8, // #1233
      MutiRate: common.UInt8, // #1247
      FailureEliminationEn: common.Bool, // #1275
      SpecialDataLen: common.Int32, // #1287
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipSM16369RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16369RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16369.decompiled.cs:1198
 */
export const ChipSM16369RGBVExtendProperty = t.intersection(
  [
    ChipSM16369RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16369RGBVExtendProperty') }),
  ],
  'ChipSM16369RGBVExtendProperty',
);
export interface ChipSM16369RGBVExtendProperty extends t.TypeOf<
  typeof ChipSM16369RGBVExtendProperty
> {
  RedExtendProperty?: ChipSM16369ExtendProperty;
  GreenExtendProperty?: ChipSM16369ExtendProperty;
  BlueExtendProperty?: ChipSM16369ExtendProperty;
  VRedExtendProperty?: ChipSM16369ExtendProperty;
}
