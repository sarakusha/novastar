import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCNS7263ExtendProperty,
  ChipCNS7263ExtendPropertyEncoded,
} from './ChipCNS7263ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCNS7263RGBVExtendPropertyBase: t.Type<
  ChipCNS7263RGBVExtendPropertyBase,
  ChipCNS7263RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_4, // #2389
      IsAdvancedMode: common.Bool_true, // #2410
      MTTime: common.Int32_0,
    }),
    t.partial({
      RedProperty: ChipCNS7263ExtendProperty, // #2373
      GreenProperty: ChipCNS7263ExtendProperty, // #2375
      BlueProperty: ChipCNS7263ExtendProperty, // #2377
      VRedProperty: ChipCNS7263ExtendProperty, // #2379
      IsUseNewModule: common.Bool, // #2408
      IsStarSwipPoint: common.Bool, // #2424
      SpecialDataLen: common.Int32, // #2436
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipCNS7263RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCNS7263RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCNS7263.decompiled.cs:2368
 */
export const ChipCNS7263RGBVExtendProperty: t.Type<
  ChipCNS7263RGBVExtendProperty,
  ChipCNS7263RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCNS7263RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCNS7263RGBVExtendProperty') }),
  ],
  'ChipCNS7263RGBVExtendProperty',
);
export interface ChipCNS7263RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipCNS7263ExtendProperty;
  GreenProperty?: ChipCNS7263ExtendProperty;
  BlueProperty?: ChipCNS7263ExtendProperty;
  VRedProperty?: ChipCNS7263ExtendProperty;
  IsUseNewModule?: boolean;
  IsAdvancedMode: boolean;
  IsStarSwipPoint?: boolean;
  MTTime: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCNS7263RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipCNS7263ExtendPropertyEncoded;
  GreenProperty?: ChipCNS7263ExtendPropertyEncoded;
  BlueProperty?: ChipCNS7263ExtendPropertyEncoded;
  VRedProperty?: ChipCNS7263ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  IsAdvancedMode: boolean;
  IsStarSwipPoint?: boolean;
  MTTime: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCNS7263RGBVExtendProperty extends ChipCNS7263RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCNS7263RGBVExtendProperty';
}
export interface ChipCNS7263RGBVExtendPropertyEncoded extends ChipCNS7263RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCNS7263RGBVExtendProperty';
}
