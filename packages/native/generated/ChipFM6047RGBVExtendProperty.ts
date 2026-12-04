import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipFM6047ExtendProperty,
  ChipFM6047ExtendPropertyEncoded,
} from './ChipFM6047ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6047RGBVExtendPropertyBase: t.Type<
  ChipFM6047RGBVExtendPropertyBase,
  ChipFM6047RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
export const ChipFM6047RGBVExtendProperty: t.Type<
  ChipFM6047RGBVExtendProperty,
  ChipFM6047RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6047RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6047RGBVExtendProperty') }),
  ],
  'ChipFM6047RGBVExtendProperty',
);
export interface ChipFM6047RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipFM6047ExtendProperty;
  GreenProperty?: ChipFM6047ExtendProperty;
  BlueProperty?: ChipFM6047ExtendProperty;
  VRedProperty?: ChipFM6047ExtendProperty;
  IsUseNewModule?: boolean;
  IsAdvancedMode?: boolean;
  EnGCLKMutiRate?: boolean;
  OpenTestEnable?: boolean;
  OpenTestModel: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
}
export interface ChipFM6047RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipFM6047ExtendPropertyEncoded;
  GreenProperty?: ChipFM6047ExtendPropertyEncoded;
  BlueProperty?: ChipFM6047ExtendPropertyEncoded;
  VRedProperty?: ChipFM6047ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  IsAdvancedMode?: boolean;
  EnGCLKMutiRate?: boolean;
  OpenTestEnable?: boolean;
  OpenTestModel: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
}
export interface ChipFM6047RGBVExtendProperty extends ChipFM6047RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6047RGBVExtendProperty';
}
export interface ChipFM6047RGBVExtendPropertyEncoded extends ChipFM6047RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6047RGBVExtendProperty';
}
