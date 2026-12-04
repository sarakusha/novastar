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
      REG_LENGTH: common.Int32_7, // #3050
      HGradientTransitionOptimization: common.UInt8_64, // #3052
      LGradientTransitionOptimization: common.UInt8_64, // #3064
      HBlankingSetting: common.UInt8_64,
    }),
    t.partial({
      RedProperty: ChipMBI5261ExtendProperty, // #3026
      GreenProperty: ChipMBI5261ExtendProperty, // #3028
      BlueProperty: ChipMBI5261ExtendProperty, // #3030
      VRedProperty: ChipMBI5261ExtendProperty, // #3040
      SpecialRegisterAddr: common.UInt32, // #3046
      IsUseNewModule: common.Bool, // #3048
      ChipLibVersion: common.UInt8, // #3076
      RemoveBadPointEnable: common.Bool, // #3088
      SubField: common.UInt8, // #3118
      DoubleFreq: common.Bool, // #3132
      GrayDepth: common.UInt8, // #3146
      IsAdvancedMode: common.Bool, // #3160
      SpecialDataLen: common.Int32, // #3172
      SepcialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipMBI5261RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5261RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5261.decompiled.cs:3025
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
