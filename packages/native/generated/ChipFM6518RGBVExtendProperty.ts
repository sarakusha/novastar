import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipFM6518ExtendProperty,
  ChipFM6518ExtendPropertyEncoded,
} from './ChipFM6518ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6518RGBVExtendPropertyBase: t.Type<
  ChipFM6518RGBVExtendPropertyBase,
  ChipFM6518RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipFM6518ExtendProperty, // #3089
      GreenProperty: ChipFM6518ExtendProperty, // #3091
      BlueProperty: ChipFM6518ExtendProperty, // #3093
      VRedProperty: ChipFM6518ExtendProperty, // #3095
      ScanCount: common.UInt8, // #3101
      IsStarSwipPoint: common.Bool, // #3115
      IsAdvancedModel: common.Bool, // #3129
      IsUseNewModule: common.Bool, // #3141
      ChipLibVersion: common.UInt8, // #3143
    }),
  ],
  'ChipFM6518RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6518RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6518.decompiled.cs:3084
 */
export const ChipFM6518RGBVExtendProperty: t.Type<
  ChipFM6518RGBVExtendProperty,
  ChipFM6518RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6518RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6518RGBVExtendProperty') }),
  ],
  'ChipFM6518RGBVExtendProperty',
);
export interface ChipFM6518RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipFM6518ExtendProperty;
  GreenProperty?: ChipFM6518ExtendProperty;
  BlueProperty?: ChipFM6518ExtendProperty;
  VRedProperty?: ChipFM6518ExtendProperty;
  ScanCount?: number;
  IsStarSwipPoint?: boolean;
  IsAdvancedModel?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipFM6518RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipFM6518ExtendPropertyEncoded;
  GreenProperty?: ChipFM6518ExtendPropertyEncoded;
  BlueProperty?: ChipFM6518ExtendPropertyEncoded;
  VRedProperty?: ChipFM6518ExtendPropertyEncoded;
  ScanCount?: number;
  IsStarSwipPoint?: boolean;
  IsAdvancedModel?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipFM6518RGBVExtendProperty extends ChipFM6518RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6518RGBVExtendProperty';
}
export interface ChipFM6518RGBVExtendPropertyEncoded extends ChipFM6518RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6518RGBVExtendProperty';
}
