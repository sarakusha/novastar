import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipSM16369ExtendProperty,
  ChipSM16369ExtendPropertyEncoded,
} from './ChipSM16369ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16369RGBVExtendPropertyBase: t.Type<
  ChipSM16369RGBVExtendPropertyBase,
  ChipSM16369RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16369.decompiled.cs:1200
 */
export const ChipSM16369RGBVExtendProperty: t.Type<
  ChipSM16369RGBVExtendProperty,
  ChipSM16369RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16369RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16369RGBVExtendProperty') }),
  ],
  'ChipSM16369RGBVExtendProperty',
);
export interface ChipSM16369RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedExtendProperty?: ChipSM16369ExtendProperty;
  GreenExtendProperty?: ChipSM16369ExtendProperty;
  BlueExtendProperty?: ChipSM16369ExtendProperty;
  VRedExtendProperty?: ChipSM16369ExtendProperty;
  IsUseNewModule?: boolean;
  IsAdvancedMode: boolean;
  ScanCount?: number;
  MutiRate?: number;
  FailureEliminationEn?: boolean;
  CurrentGainGrade: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipSM16369RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedExtendProperty?: ChipSM16369ExtendPropertyEncoded;
  GreenExtendProperty?: ChipSM16369ExtendPropertyEncoded;
  BlueExtendProperty?: ChipSM16369ExtendPropertyEncoded;
  VRedExtendProperty?: ChipSM16369ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  IsAdvancedMode: boolean;
  ScanCount?: number;
  MutiRate?: number;
  FailureEliminationEn?: boolean;
  CurrentGainGrade: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipSM16369RGBVExtendProperty extends ChipSM16369RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16369RGBVExtendProperty';
}
export interface ChipSM16369RGBVExtendPropertyEncoded extends ChipSM16369RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16369RGBVExtendProperty';
}
