import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCS2017SExtendProperty,
  ChipCS2017SExtendPropertyEncoded,
} from './ChipCS2017SExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCS2017SRGBVExtendPropertyBase: t.Type<
  ChipCS2017SRGBVExtendPropertyBase,
  ChipCS2017SRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCS2017SExtendProperty, // #190
      GreenProperty: ChipCS2017SExtendProperty, // #192
      BlueProperty: ChipCS2017SExtendProperty, // #194
      VRedProperty: ChipCS2017SExtendProperty, // #196
      IsAdvancedMode: common.Bool, // #204
      IsUseNewModule: common.Bool, // #216
      ConfigDataLen: common.Int32, // #218
      FirstDataLen: common.Int32, // #220
      FirstStartIndex: common.Int32, // #222
      FirstRegisterAddr: common.Int32, // #224
    }),
  ],
  'ChipCS2017SRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCS2017SRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCS2017S.decompiled.cs:183
 */
export const ChipCS2017SRGBVExtendProperty: t.Type<
  ChipCS2017SRGBVExtendProperty,
  ChipCS2017SRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCS2017SRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCS2017SRGBVExtendProperty') }),
  ],
  'ChipCS2017SRGBVExtendProperty',
);
export interface ChipCS2017SRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCS2017SExtendProperty;
  GreenProperty?: ChipCS2017SExtendProperty;
  BlueProperty?: ChipCS2017SExtendProperty;
  VRedProperty?: ChipCS2017SExtendProperty;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  ConfigDataLen?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
}
export interface ChipCS2017SRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCS2017SExtendPropertyEncoded;
  GreenProperty?: ChipCS2017SExtendPropertyEncoded;
  BlueProperty?: ChipCS2017SExtendPropertyEncoded;
  VRedProperty?: ChipCS2017SExtendPropertyEncoded;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  ConfigDataLen?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
}
export interface ChipCS2017SRGBVExtendProperty extends ChipCS2017SRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCS2017SRGBVExtendProperty';
}
export interface ChipCS2017SRGBVExtendPropertyEncoded extends ChipCS2017SRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCS2017SRGBVExtendProperty';
}
