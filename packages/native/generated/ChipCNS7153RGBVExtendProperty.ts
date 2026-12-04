import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCNS7153ExtendProperty,
  ChipCNS7153ExtendPropertyEncoded,
} from './ChipCNS7153ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCNS7153RGBVExtendPropertyBase: t.Type<
  ChipCNS7153RGBVExtendPropertyBase,
  ChipCNS7153RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsAdvancedMode: common.Bool_true,
    }),
    t.partial({
      RedProperty: ChipCNS7153ExtendProperty, // #1791
      GreenProperty: ChipCNS7153ExtendProperty, // #1793
      BlueProperty: ChipCNS7153ExtendProperty, // #1795
      VRedProperty: ChipCNS7153ExtendProperty, // #1797
      IsUseNewModule: common.Bool,
    }),
  ],
  'ChipCNS7153RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCNS7153RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCNS7153.decompiled.cs:1784
 */
export const ChipCNS7153RGBVExtendProperty: t.Type<
  ChipCNS7153RGBVExtendProperty,
  ChipCNS7153RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCNS7153RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCNS7153RGBVExtendProperty') }),
  ],
  'ChipCNS7153RGBVExtendProperty',
);
export interface ChipCNS7153RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCNS7153ExtendProperty;
  GreenProperty?: ChipCNS7153ExtendProperty;
  BlueProperty?: ChipCNS7153ExtendProperty;
  VRedProperty?: ChipCNS7153ExtendProperty;
  IsUseNewModule?: boolean;
  IsAdvancedMode: boolean;
}
export interface ChipCNS7153RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCNS7153ExtendPropertyEncoded;
  GreenProperty?: ChipCNS7153ExtendPropertyEncoded;
  BlueProperty?: ChipCNS7153ExtendPropertyEncoded;
  VRedProperty?: ChipCNS7153ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  IsAdvancedMode: boolean;
}
export interface ChipCNS7153RGBVExtendProperty extends ChipCNS7153RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCNS7153RGBVExtendProperty';
}
export interface ChipCNS7153RGBVExtendPropertyEncoded extends ChipCNS7153RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCNS7153RGBVExtendProperty';
}
