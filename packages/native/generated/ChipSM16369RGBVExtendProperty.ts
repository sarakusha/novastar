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
      IsAdvancedMode: common.Bool_true, // #1287
      CurrentGainGrade: common.UInt8_2,
    }),
    t.partial({
      RedExtendProperty: ChipSM16369ExtendProperty, // #1229
      GreenExtendProperty: ChipSM16369ExtendProperty, // #1231
      BlueExtendProperty: ChipSM16369ExtendProperty, // #1233
      VRedExtendProperty: ChipSM16369ExtendProperty, // #1235
      IsUseNewModule: common.Bool, // #1247
      ScanCount: common.UInt8, // #1259
      MutiRate: common.UInt8, // #1273
      FailureEliminationEn: common.Bool, // #1301
      SpecialDataLen: common.Int32, // #1313
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipSM16369RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16369RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16369.decompiled.cs:1226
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
