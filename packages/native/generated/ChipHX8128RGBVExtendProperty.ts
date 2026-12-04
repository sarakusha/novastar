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
      RedProperty: ChipHX8128ExtendProperty, // #3111
      GreenProperty: ChipHX8128ExtendProperty, // #3113
      BlueProperty: ChipHX8128ExtendProperty, // #3115
      VRedProperty: ChipHX8128ExtendProperty, // #3117
      IsAdvancedMode: common.Bool, // #3140
      IsAdvancedFre: common.Bool, // #3152
      SubField: common.UInt8, // #3164
      GrayDepth: common.UInt8, // #3176
      IsUseNewModule: common.Bool, // #3188
      SpecialDataLen: common.Int32, // #3190
      SpecialRegisterAddr: common.UInt32, // #3192
      OpenDetection: common.Bool, // #3194
      RemoveBadPoint: common.Bool, // #3209
      M: common.UInt8, // #3224
      N: common.UInt8, // #3241
      P: common.UInt8, // #3258
      FirstDataLen: common.Int32, // #3351
      FirstStartIndex: common.Int32, // #3353
      FirstRegisterAddr: common.Int32, // #3355
      ErrRedGain: common.Int32, // #3357
      ErrGreenGain: common.Int32, // #3369
      ErrBlueGain: common.Int32,
    }),
  ],
  'ChipHX8128RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8128RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8128.decompiled.cs:3104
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
