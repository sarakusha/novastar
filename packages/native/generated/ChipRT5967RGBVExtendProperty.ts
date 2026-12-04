import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipRT5967ExtendProperty,
  ChipRT5967ExtendPropertyEncoded,
} from './ChipRT5967ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipRT5967RGBVExtendPropertyBase: t.Type<
  ChipRT5967RGBVExtendPropertyBase,
  ChipRT5967RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_5,
    }),
    t.partial({
      RedProperty: ChipRT5967ExtendProperty, // #432
      GreenProperty: ChipRT5967ExtendProperty, // #434
      BlueProperty: ChipRT5967ExtendProperty, // #436
      VRedProperty: ChipRT5967ExtendProperty, // #438
      IsUseNewModule: common.Bool, // #444
      ChipLibVersion: common.UInt8, // #446
      SpecialDataLen: common.Int32, // #448
      SpecialRegisterAddr: common.UInt32, // #450
      GrayDepth: common.UInt8, // #452
      GrayEnhance: common.Bool, // #479
      ScanType: common.UInt8, // #493
      IsAdvancedMode: common.Bool,
    }),
  ],
  'ChipRT5967RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipRT5967RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipRT5967.decompiled.cs:429
 */
export const ChipRT5967RGBVExtendProperty: t.Type<
  ChipRT5967RGBVExtendProperty,
  ChipRT5967RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipRT5967RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipRT5967RGBVExtendProperty') }),
  ],
  'ChipRT5967RGBVExtendProperty',
);
export interface ChipRT5967RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipRT5967ExtendProperty;
  GreenProperty?: ChipRT5967ExtendProperty;
  BlueProperty?: ChipRT5967ExtendProperty;
  VRedProperty?: ChipRT5967ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  GrayDepth?: number;
  GrayEnhance?: boolean;
  ScanType?: number;
  IsAdvancedMode?: boolean;
}
export interface ChipRT5967RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipRT5967ExtendPropertyEncoded;
  GreenProperty?: ChipRT5967ExtendPropertyEncoded;
  BlueProperty?: ChipRT5967ExtendPropertyEncoded;
  VRedProperty?: ChipRT5967ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  GrayDepth?: number;
  GrayEnhance?: boolean;
  ScanType?: number;
  IsAdvancedMode?: boolean;
}
export interface ChipRT5967RGBVExtendProperty extends ChipRT5967RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipRT5967RGBVExtendProperty';
}
export interface ChipRT5967RGBVExtendPropertyEncoded extends ChipRT5967RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipRT5967RGBVExtendProperty';
}
