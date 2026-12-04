import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipHX8128ExtendProperty } from './ChipHX8128ExtendProperty'; // import
export const ChipHX8128RGBVExtendPropertyBase = t.intersection(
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
export const ChipHX8128RGBVExtendProperty = t.intersection(
  [
    ChipHX8128RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8128RGBVExtendProperty') }),
  ],
  'ChipHX8128RGBVExtendProperty',
);
export interface ChipHX8128RGBVExtendProperty extends t.TypeOf<
  typeof ChipHX8128RGBVExtendProperty
> {
  RedProperty?: ChipHX8128ExtendProperty;
  GreenProperty?: ChipHX8128ExtendProperty;
  BlueProperty?: ChipHX8128ExtendProperty;
  VRedProperty?: ChipHX8128ExtendProperty;
}
