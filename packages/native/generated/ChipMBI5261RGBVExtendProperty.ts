import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMBI5261ExtendProperty,
  ChipMBI5261ExtendPropertyEncoded,
} from './ChipMBI5261ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5261RGBVExtendPropertyBase: t.Type<
  ChipMBI5261RGBVExtendPropertyBase,
  ChipMBI5261RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_7, // #3018
      HGradientTransitionOptimization: common.UInt8_64, // #3020
      LGradientTransitionOptimization: common.UInt8_64, // #3032
      HBlankingSetting: common.UInt8_64,
    }),
    t.partial({
      RedProperty: ChipMBI5261ExtendProperty, // #2994
      GreenProperty: ChipMBI5261ExtendProperty, // #2996
      BlueProperty: ChipMBI5261ExtendProperty, // #2998
      VRedProperty: ChipMBI5261ExtendProperty, // #3008
      SpecialRegisterAddr: common.UInt32, // #3014
      IsUseNewModule: common.Bool, // #3016
      ChipLibVersion: common.UInt8, // #3044
      RemoveBadPointEnable: common.Bool, // #3056
      SubField: common.UInt8, // #3086
      DoubleFreq: common.Bool, // #3100
      GrayDepth: common.UInt8, // #3114
      IsAdvancedMode: common.Bool, // #3128
      SpecialDataLen: common.Int32, // #3140
      SepcialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipMBI5261RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5261RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5261.decompiled.cs:2993
 */
export const ChipMBI5261RGBVExtendProperty: t.Type<
  ChipMBI5261RGBVExtendProperty,
  ChipMBI5261RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5261RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5261RGBVExtendProperty') }),
  ],
  'ChipMBI5261RGBVExtendProperty',
);
export interface ChipMBI5261RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipMBI5261ExtendProperty;
  GreenProperty?: ChipMBI5261ExtendProperty;
  BlueProperty?: ChipMBI5261ExtendProperty;
  VRedProperty?: ChipMBI5261ExtendProperty;
  REG_LENGTH: number;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  HGradientTransitionOptimization: number;
  LGradientTransitionOptimization: number;
  HBlankingSetting: number;
  RemoveBadPointEnable?: boolean;
  SubField?: number;
  DoubleFreq?: boolean;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SepcialRegisterAddr?: number;
}
export interface ChipMBI5261RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipMBI5261ExtendPropertyEncoded;
  GreenProperty?: ChipMBI5261ExtendPropertyEncoded;
  BlueProperty?: ChipMBI5261ExtendPropertyEncoded;
  VRedProperty?: ChipMBI5261ExtendPropertyEncoded;
  REG_LENGTH: number;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  HGradientTransitionOptimization: number;
  LGradientTransitionOptimization: number;
  HBlankingSetting: number;
  RemoveBadPointEnable?: boolean;
  SubField?: number;
  DoubleFreq?: boolean;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SepcialRegisterAddr?: number;
}
export interface ChipMBI5261RGBVExtendProperty extends ChipMBI5261RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5261RGBVExtendProperty';
}
export interface ChipMBI5261RGBVExtendPropertyEncoded extends ChipMBI5261RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5261RGBVExtendProperty';
}
