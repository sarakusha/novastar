import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipHBS1910ExtendProperty,
  ChipHBS1910ExtendPropertyEncoded,
} from './ChipHBS1910ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHBS1910RGBVExtendPropertyBase: t.Type<
  ChipHBS1910RGBVExtendPropertyBase,
  ChipHBS1910RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipHBS1910ExtendProperty, // #1170
      GreenProperty: ChipHBS1910ExtendProperty, // #1172
      BlueProperty: ChipHBS1910ExtendProperty, // #1174
      VRedProperty: ChipHBS1910ExtendProperty, // #1176
      IsAdvancedMode: common.Bool, // #1182
      IsUseNewModule: common.Bool, // #1194
      ChipLibVersion: common.UInt8, // #1196
    }),
  ],
  'ChipHBS1910RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipHBS1910RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHBS1910.decompiled.cs:1165
 */
export const ChipHBS1910RGBVExtendProperty: t.Type<
  ChipHBS1910RGBVExtendProperty,
  ChipHBS1910RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHBS1910RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHBS1910RGBVExtendProperty') }),
  ],
  'ChipHBS1910RGBVExtendProperty',
);
export interface ChipHBS1910RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipHBS1910ExtendProperty;
  GreenProperty?: ChipHBS1910ExtendProperty;
  BlueProperty?: ChipHBS1910ExtendProperty;
  VRedProperty?: ChipHBS1910ExtendProperty;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipHBS1910RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipHBS1910ExtendPropertyEncoded;
  GreenProperty?: ChipHBS1910ExtendPropertyEncoded;
  BlueProperty?: ChipHBS1910ExtendPropertyEncoded;
  VRedProperty?: ChipHBS1910ExtendPropertyEncoded;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipHBS1910RGBVExtendProperty extends ChipHBS1910RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipHBS1910RGBVExtendProperty';
}
export interface ChipHBS1910RGBVExtendPropertyEncoded extends ChipHBS1910RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHBS1910RGBVExtendProperty';
}
