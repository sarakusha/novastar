import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipRT5938SSExtendProperty,
  ChipRT5938SSExtendPropertyEncoded,
} from './ChipRT5938SSExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipRT5938SSRGBVExtendPropertyBase: t.Type<
  ChipRT5938SSRGBVExtendPropertyBase,
  ChipRT5938SSRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_1,
    }),
    t.partial({
      RedProperty: ChipRT5938SSExtendProperty, // #4816
      GreenProperty: ChipRT5938SSExtendProperty, // #4818
      BlueProperty: ChipRT5938SSExtendProperty, // #4820
      VRedProperty: ChipRT5938SSExtendProperty, // #4822
      IsUseNewModule: common.Bool, // #4828
      IsAdvancedMode: common.Bool, // #4830
      SpecialDataLen: common.Int32, // #4842
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipRT5938SSRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipRT5938SSRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipRT5938SS.decompiled.cs:4813
 */
export const ChipRT5938SSRGBVExtendProperty: t.Type<
  ChipRT5938SSRGBVExtendProperty,
  ChipRT5938SSRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipRT5938SSRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipRT5938SSRGBVExtendProperty') }),
  ],
  'ChipRT5938SSRGBVExtendProperty',
);
export interface ChipRT5938SSRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipRT5938SSExtendProperty;
  GreenProperty?: ChipRT5938SSExtendProperty;
  BlueProperty?: ChipRT5938SSExtendProperty;
  VRedProperty?: ChipRT5938SSExtendProperty;
  IsUseNewModule?: boolean;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipRT5938SSRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipRT5938SSExtendPropertyEncoded;
  GreenProperty?: ChipRT5938SSExtendPropertyEncoded;
  BlueProperty?: ChipRT5938SSExtendPropertyEncoded;
  VRedProperty?: ChipRT5938SSExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipRT5938SSRGBVExtendProperty extends ChipRT5938SSRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipRT5938SSRGBVExtendProperty';
}
export interface ChipRT5938SSRGBVExtendPropertyEncoded extends ChipRT5938SSRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipRT5938SSRGBVExtendProperty';
}
