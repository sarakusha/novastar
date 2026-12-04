import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND2263ExtendProperty,
  ChipICND2263ExtendPropertyEncoded,
} from './ChipICND2263ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2263RGBVExtendPropertyBase: t.Type<
  ChipICND2263RGBVExtendPropertyBase,
  ChipICND2263RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_16,
    }),
    t.partial({
      RedProperty: ChipICND2263ExtendProperty, // #252
      GreenProperty: ChipICND2263ExtendProperty, // #254
      BlueProperty: ChipICND2263ExtendProperty, // #256
      VRedProperty: ChipICND2263ExtendProperty, // #258
      IsUseNewModule: common.Bool, // #264
      ChipLibVersion: common.UInt8, // #266
      DefaultRegisterType: common.UInt8, // #283
      EnhancedMode: common.Bool, // #295
      IsAdvancedMode: common.Bool, // #307
      SpecialDataLen: common.Int32, // #319
      SpecialRegisterAddr: common.UInt32, // #321
      LowAshUniformity: common.Bool, // #323
      RefreshVS: common.UInt8, // #337
      LEDRefreshRate: common.UInt8,
    }),
  ],
  'ChipICND2263RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2263RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2263.decompiled.cs:249
 */
export const ChipICND2263RGBVExtendProperty: t.Type<
  ChipICND2263RGBVExtendProperty,
  ChipICND2263RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2263RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2263RGBVExtendProperty') }),
  ],
  'ChipICND2263RGBVExtendProperty',
);
export interface ChipICND2263RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipICND2263ExtendProperty;
  GreenProperty?: ChipICND2263ExtendProperty;
  BlueProperty?: ChipICND2263ExtendProperty;
  VRedProperty?: ChipICND2263ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  DefaultRegisterType?: number;
  EnhancedMode?: boolean;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  LowAshUniformity?: boolean;
  RefreshVS?: number;
  LEDRefreshRate?: number;
}
export interface ChipICND2263RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipICND2263ExtendPropertyEncoded;
  GreenProperty?: ChipICND2263ExtendPropertyEncoded;
  BlueProperty?: ChipICND2263ExtendPropertyEncoded;
  VRedProperty?: ChipICND2263ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  DefaultRegisterType?: number;
  EnhancedMode?: boolean;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  LowAshUniformity?: boolean;
  RefreshVS?: number;
  LEDRefreshRate?: number;
}
export interface ChipICND2263RGBVExtendProperty extends ChipICND2263RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2263RGBVExtendProperty';
}
export interface ChipICND2263RGBVExtendPropertyEncoded extends ChipICND2263RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2263RGBVExtendProperty';
}
