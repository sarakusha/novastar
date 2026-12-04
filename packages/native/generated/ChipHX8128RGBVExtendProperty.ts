import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipHX8128ExtendProperty,
  ChipHX8128ExtendPropertyEncoded,
} from './ChipHX8128ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHX8128RGBVExtendPropertyBase: t.Type<
  ChipHX8128RGBVExtendPropertyBase,
  ChipHX8128RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_13,
    }),
    t.partial({
      RedProperty: ChipHX8128ExtendProperty, // #3143
      GreenProperty: ChipHX8128ExtendProperty, // #3145
      BlueProperty: ChipHX8128ExtendProperty, // #3147
      VRedProperty: ChipHX8128ExtendProperty, // #3149
      IsAdvancedMode: common.Bool, // #3172
      IsAdvancedFre: common.Bool, // #3184
      SubField: common.UInt8, // #3196
      GrayDepth: common.UInt8, // #3208
      IsUseNewModule: common.Bool, // #3220
      SpecialDataLen: common.Int32, // #3222
      SpecialRegisterAddr: common.UInt32, // #3224
      OpenDetection: common.Bool, // #3226
      RemoveBadPoint: common.Bool, // #3241
      M: common.UInt8, // #3256
      N: common.UInt8, // #3273
      P: common.UInt8, // #3290
      FirstDataLen: common.Int32, // #3383
      FirstStartIndex: common.Int32, // #3385
      FirstRegisterAddr: common.Int32, // #3387
      ErrRedGain: common.Int32, // #3389
      ErrGreenGain: common.Int32, // #3401
      ErrBlueGain: common.Int32,
    }),
  ],
  'ChipHX8128RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8128RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8128.decompiled.cs:3138
 */
export const ChipHX8128RGBVExtendProperty: t.Type<
  ChipHX8128RGBVExtendProperty,
  ChipHX8128RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHX8128RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8128RGBVExtendProperty') }),
  ],
  'ChipHX8128RGBVExtendProperty',
);
export interface ChipHX8128RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipHX8128ExtendProperty;
  GreenProperty?: ChipHX8128ExtendProperty;
  BlueProperty?: ChipHX8128ExtendProperty;
  VRedProperty?: ChipHX8128ExtendProperty;
  IsAdvancedMode?: boolean;
  IsAdvancedFre?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  OpenDetection?: boolean;
  RemoveBadPoint?: boolean;
  M?: number;
  N?: number;
  P?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
}
export interface ChipHX8128RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipHX8128ExtendPropertyEncoded;
  GreenProperty?: ChipHX8128ExtendPropertyEncoded;
  BlueProperty?: ChipHX8128ExtendPropertyEncoded;
  VRedProperty?: ChipHX8128ExtendPropertyEncoded;
  IsAdvancedMode?: boolean;
  IsAdvancedFre?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  OpenDetection?: boolean;
  RemoveBadPoint?: boolean;
  M?: number;
  N?: number;
  P?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
}
export interface ChipHX8128RGBVExtendProperty extends ChipHX8128RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8128RGBVExtendProperty';
}
export interface ChipHX8128RGBVExtendPropertyEncoded extends ChipHX8128RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHX8128RGBVExtendProperty';
}
