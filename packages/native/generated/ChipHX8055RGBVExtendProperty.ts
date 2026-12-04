import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipHX8055ExtendProperty,
  ChipHX8055ExtendPropertyEncoded,
} from './ChipHX8055ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHX8055RGBVExtendPropertyBase: t.Type<
  ChipHX8055RGBVExtendPropertyBase,
  ChipHX8055RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsAdvancedMode: common.Bool_true,
    }),
    t.partial({
      RedProperty: ChipHX8055ExtendProperty, // #1785
      GreenProperty: ChipHX8055ExtendProperty, // #1787
      BlueProperty: ChipHX8055ExtendProperty, // #1789
      VRedProperty: ChipHX8055ExtendProperty, // #1791
      IsUseNewModule: common.Bool,
    }),
  ],
  'ChipHX8055RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8055RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8055.decompiled.cs:1780
 */
export const ChipHX8055RGBVExtendProperty: t.Type<
  ChipHX8055RGBVExtendProperty,
  ChipHX8055RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHX8055RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8055RGBVExtendProperty') }),
  ],
  'ChipHX8055RGBVExtendProperty',
);
export interface ChipHX8055RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipHX8055ExtendProperty;
  GreenProperty?: ChipHX8055ExtendProperty;
  BlueProperty?: ChipHX8055ExtendProperty;
  VRedProperty?: ChipHX8055ExtendProperty;
  IsUseNewModule?: boolean;
  IsAdvancedMode: boolean;
}
export interface ChipHX8055RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipHX8055ExtendPropertyEncoded;
  GreenProperty?: ChipHX8055ExtendPropertyEncoded;
  BlueProperty?: ChipHX8055ExtendPropertyEncoded;
  VRedProperty?: ChipHX8055ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  IsAdvancedMode: boolean;
}
export interface ChipHX8055RGBVExtendProperty extends ChipHX8055RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8055RGBVExtendProperty';
}
export interface ChipHX8055RGBVExtendPropertyEncoded extends ChipHX8055RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHX8055RGBVExtendProperty';
}
