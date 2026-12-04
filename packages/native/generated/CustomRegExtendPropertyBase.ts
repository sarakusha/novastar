import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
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
      IsAdvancedMode: common.Bool, // #64016
      RegValueConfigFirst: common.UInt16, // #64029
      RegValueConfigSecond: common.UInt16,
    }),
  ],
  'CustomRegExtendPropertyBaseBase',
);
/**
 * Codec for {@link CustomRegExtendPropertyBase}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:64007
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
export type CustomRegExtendPropertyBaseBaseEncoded = CustomRegExtendPropertyBaseBase;
export interface CustomRegExtendPropertyBase extends CustomRegExtendPropertyBaseBase {
  '@_xsi:type'?: 'CustomRegExtendPropertyBase';
}
export type CustomRegExtendPropertyBaseEncoded = CustomRegExtendPropertyBase;
