import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCS2017ExtendProperty,
  ChipCS2017ExtendPropertyEncoded,
} from './ChipCS2017ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCS2017RGBVExtendPropertyBase: t.Type<
  ChipCS2017RGBVExtendPropertyBase,
  ChipCS2017RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCS2017ExtendProperty, // #187
      GreenProperty: ChipCS2017ExtendProperty, // #189
      BlueProperty: ChipCS2017ExtendProperty, // #191
      VRedProperty: ChipCS2017ExtendProperty, // #193
      IsAdvancedMode: common.Bool, // #201
      IsUseNewModule: common.Bool, // #213
      FirstDataLen: common.Int32, // #215
      FirstStartIndex: common.Int32, // #217
      FirstRegisterAddr: common.Int32, // #219
      ConfigDataLen: common.Int32, // #221
    }),
  ],
  'ChipCS2017RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCS2017RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCS2017.decompiled.cs:182
 */
export const ChipCS2017RGBVExtendProperty: t.Type<
  ChipCS2017RGBVExtendProperty,
  ChipCS2017RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCS2017RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCS2017RGBVExtendProperty') }),
  ],
  'ChipCS2017RGBVExtendProperty',
);
export interface ChipCS2017RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCS2017ExtendProperty;
  GreenProperty?: ChipCS2017ExtendProperty;
  BlueProperty?: ChipCS2017ExtendProperty;
  VRedProperty?: ChipCS2017ExtendProperty;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ConfigDataLen?: number;
}
export interface ChipCS2017RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCS2017ExtendPropertyEncoded;
  GreenProperty?: ChipCS2017ExtendPropertyEncoded;
  BlueProperty?: ChipCS2017ExtendPropertyEncoded;
  VRedProperty?: ChipCS2017ExtendPropertyEncoded;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ConfigDataLen?: number;
}
export interface ChipCS2017RGBVExtendProperty extends ChipCS2017RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCS2017RGBVExtendProperty';
}
export interface ChipCS2017RGBVExtendPropertyEncoded extends ChipCS2017RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCS2017RGBVExtendProperty';
}
