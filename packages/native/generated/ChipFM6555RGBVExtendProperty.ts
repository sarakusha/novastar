import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipFM6555ExtendProperty,
  ChipFM6555ExtendPropertyEncoded,
} from './ChipFM6555ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6555RGBVExtendPropertyBase: t.Type<
  ChipFM6555RGBVExtendPropertyBase,
  ChipFM6555RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_48,
    }),
    t.partial({
      RedProperty: ChipFM6555ExtendProperty, // #1254
      GreenProperty: ChipFM6555ExtendProperty, // #1256
      BlueProperty: ChipFM6555ExtendProperty, // #1258
      VRedProperty: ChipFM6555ExtendProperty, // #1260
      IsUseNewModule: common.Bool, // #1478
      ChipLibVersion: common.UInt8,
    }),
  ],
  'ChipFM6555RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6555RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6555.decompiled.cs:1251
 */
export const ChipFM6555RGBVExtendProperty: t.Type<
  ChipFM6555RGBVExtendProperty,
  ChipFM6555RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6555RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6555RGBVExtendProperty') }),
  ],
  'ChipFM6555RGBVExtendProperty',
);
export interface ChipFM6555RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipFM6555ExtendProperty;
  GreenProperty?: ChipFM6555ExtendProperty;
  BlueProperty?: ChipFM6555ExtendProperty;
  VRedProperty?: ChipFM6555ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipFM6555RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipFM6555ExtendPropertyEncoded;
  GreenProperty?: ChipFM6555ExtendPropertyEncoded;
  BlueProperty?: ChipFM6555ExtendPropertyEncoded;
  VRedProperty?: ChipFM6555ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipFM6555RGBVExtendProperty extends ChipFM6555RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6555RGBVExtendProperty';
}
export interface ChipFM6555RGBVExtendPropertyEncoded extends ChipFM6555RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6555RGBVExtendProperty';
}
