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
      IsAdvancedMode: common.Bool_true, // #3585
      CurrentGainGrade: common.UInt8_2,
    }),
    t.partial({
      RedExtendProperty: ChipSM16388ExtendProperty, // #3541
      GreenExtendProperty: ChipSM16388ExtendProperty, // #3543
      BlueExtendProperty: ChipSM16388ExtendProperty, // #3545
      VRedExtendProperty: ChipSM16388ExtendProperty, // #3547
      IsUseNewModule: common.Bool, // #3555
      SubFields: common.UInt8, // #3557
      ScanCount: common.UInt8, // #3571
      FailureEliminationEn: common.Bool, // #3599
      FrequencyDoublingEn: common.Bool, // #3601
      SpecialDataLen: common.Int32, // #3615
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipSM16388RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16388RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16388.decompiled.cs:3536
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
