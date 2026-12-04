import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipSM16388ExtendProperty,
  ChipSM16388ExtendPropertyEncoded,
} from './ChipSM16388ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16388RGBVExtendPropertyBase: t.Type<
  ChipSM16388RGBVExtendPropertyBase,
  ChipSM16388RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsAdvancedMode: common.Bool_true, // #3579
      CurrentGainGrade: common.UInt8_2,
    }),
    t.partial({
      RedExtendProperty: ChipSM16388ExtendProperty, // #3535
      GreenExtendProperty: ChipSM16388ExtendProperty, // #3537
      BlueExtendProperty: ChipSM16388ExtendProperty, // #3539
      VRedExtendProperty: ChipSM16388ExtendProperty, // #3541
      IsUseNewModule: common.Bool, // #3549
      SubFields: common.UInt8, // #3551
      ScanCount: common.UInt8, // #3565
      FailureEliminationEn: common.Bool, // #3593
      FrequencyDoublingEn: common.Bool, // #3595
      SpecialDataLen: common.Int32, // #3609
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipSM16388RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16388RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16388.decompiled.cs:3532
 */
export const ChipSM16388RGBVExtendProperty: t.Type<
  ChipSM16388RGBVExtendProperty,
  ChipSM16388RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16388RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16388RGBVExtendProperty') }),
  ],
  'ChipSM16388RGBVExtendProperty',
);
export interface ChipSM16388RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedExtendProperty?: ChipSM16388ExtendProperty;
  GreenExtendProperty?: ChipSM16388ExtendProperty;
  BlueExtendProperty?: ChipSM16388ExtendProperty;
  VRedExtendProperty?: ChipSM16388ExtendProperty;
  IsUseNewModule?: boolean;
  IsAdvancedMode: boolean;
  SubFields?: number;
  ScanCount?: number;
  FailureEliminationEn?: boolean;
  CurrentGainGrade: number;
  FrequencyDoublingEn?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipSM16388RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedExtendProperty?: ChipSM16388ExtendPropertyEncoded;
  GreenExtendProperty?: ChipSM16388ExtendPropertyEncoded;
  BlueExtendProperty?: ChipSM16388ExtendPropertyEncoded;
  VRedExtendProperty?: ChipSM16388ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  IsAdvancedMode: boolean;
  SubFields?: number;
  ScanCount?: number;
  FailureEliminationEn?: boolean;
  CurrentGainGrade: number;
  FrequencyDoublingEn?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipSM16388RGBVExtendProperty extends ChipSM16388RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16388RGBVExtendProperty';
}
export interface ChipSM16388RGBVExtendPropertyEncoded extends ChipSM16388RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16388RGBVExtendProperty';
}
