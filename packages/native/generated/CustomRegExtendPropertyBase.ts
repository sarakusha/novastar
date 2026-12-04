import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const CustomRegExtendPropertyBaseBase: t.Type<
  CustomRegExtendPropertyBaseBase,
  CustomRegExtendPropertyBaseBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValueConfigThird: common.UInt16_30976,
    }),
    t.partial({
      IsAdvancedMode: common.Bool, // #66407
      RegValueConfigFirst: common.UInt16, // #66420
      RegValueConfigSecond: common.UInt16,
    }),
  ],
  'CustomRegExtendPropertyBaseBase',
);
/**
 * Codec for {@link CustomRegExtendPropertyBase}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:66398
 */
export const CustomRegExtendPropertyBase: t.Type<
  CustomRegExtendPropertyBase,
  CustomRegExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    CustomRegExtendPropertyBaseBase,
    t.partial({ '@_xsi:type': t.literal('CustomRegExtendPropertyBase') }),
  ],
  'CustomRegExtendPropertyBase',
);
export interface CustomRegExtendPropertyBaseBase extends ChipBaseExtendPropey {
  IsAdvancedMode?: boolean;
  RegValueConfigFirst?: number;
  RegValueConfigSecond?: number;
  RegValueConfigThird: number;
}
export interface CustomRegExtendPropertyBaseBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsAdvancedMode?: boolean;
  RegValueConfigFirst?: number;
  RegValueConfigSecond?: number;
  RegValueConfigThird: number;
}
export interface CustomRegExtendPropertyBase extends CustomRegExtendPropertyBaseBase {
  '@_xsi:type'?: 'CustomRegExtendPropertyBase';
}
export interface CustomRegExtendPropertyBaseEncoded extends CustomRegExtendPropertyBaseBaseEncoded {
  '@_xsi:type'?: 'CustomRegExtendPropertyBase';
}
