import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipMBI5261ExtendProperty } from './ChipMBI5261ExtendProperty'; // import
export const ChipMBI5261RGBVExtendPropertyBase = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5261.decompiled.cs:2991
 */
export const ChipMBI5261RGBVExtendProperty = t.intersection(
  [
    ChipMBI5261RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5261RGBVExtendProperty') }),
  ],
  'ChipMBI5261RGBVExtendProperty',
);
export interface ChipMBI5261RGBVExtendProperty extends t.TypeOf<
  typeof ChipMBI5261RGBVExtendProperty
> {
  RedProperty?: ChipMBI5261ExtendProperty;
  GreenProperty?: ChipMBI5261ExtendProperty;
  BlueProperty?: ChipMBI5261ExtendProperty;
  VRedProperty?: ChipMBI5261ExtendProperty;
}
