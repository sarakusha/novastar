import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipFM6047ExtendProperty } from './ChipFM6047ExtendProperty'; // import
export const ChipFM6047RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      OpenTestModel: common.UInt8_0,
    }),
    t.partial({
      RedProperty: ChipFM6047ExtendProperty, // #3062
      GreenProperty: ChipFM6047ExtendProperty, // #3064
      BlueProperty: ChipFM6047ExtendProperty, // #3066
      VRedProperty: ChipFM6047ExtendProperty, // #3068
      IsUseNewModule: common.Bool, // #3078
      IsAdvancedMode: common.Bool, // #3097
      EnGCLKMutiRate: common.Bool, // #3109
      OpenTestEnable: common.Bool, // #3135
      FirstDataLen: common.Int32, // #3149
      FirstStartIndex: common.Int32, // #3151
      FirstRegisterAddr: common.Int32, // #3153
      SecondDataLen: common.Int32, // #3155
      SecondStartIndex: common.Int32, // #3157
      SecondRegisterAddr: common.Int32, // #3159
      ThirdDataLen: common.Int32, // #3161
      ThirdDataStartIndex: common.Int32, // #3163
      ThirdRegisterAddr: common.Int32, // #3165
      FourthDataLen: common.Int32, // #3167
      FourthStartIndex: common.Int32, // #3169
      FourthRegisterAddr: common.Int32,
    }),
  ],
  'ChipFM6047RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6047RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6047.decompiled.cs:3057
 */
export const ChipFM6047RGBVExtendProperty = t.intersection(
  [
    ChipFM6047RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6047RGBVExtendProperty') }),
  ],
  'ChipFM6047RGBVExtendProperty',
);
export interface ChipFM6047RGBVExtendProperty extends t.TypeOf<
  typeof ChipFM6047RGBVExtendProperty
> {
  RedProperty?: ChipFM6047ExtendProperty;
  GreenProperty?: ChipFM6047ExtendProperty;
  BlueProperty?: ChipFM6047ExtendProperty;
  VRedProperty?: ChipFM6047ExtendProperty;
}
