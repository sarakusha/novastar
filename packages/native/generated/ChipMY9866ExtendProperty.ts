import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMY9866ExtendPropertyBase: t.Type<
  ChipMY9866ExtendPropertyBase,
  ChipMY9866ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsAdvancedMode: common.Bool, // #48124
      RActionSpeed: common.Int32, // #48137
      GActionSpeed: common.Int32, // #48150
      BActionSpeed: common.Int32, // #48163
      RBlankingFunction: common.Int32, // #48176
      GBlankingFunction: common.Int32, // #48189
      BBlankingFunction: common.Int32, // #48202
      RQuicklyOpenFunction: common.Int32, // #48215
      GQuicklyOpenFunction: common.Int32, // #48228
      BQuicklyOpenFunction: common.Int32, // #48241
      RedRegValueConfigFirst: common.UInt16, // #48254
      GreenRegValueConfigFirst: common.UInt16, // #48267
      BlueRegValueConfigFirst: common.UInt16, // #48280
      VRedRegValueConfigFirst: common.UInt16, // #48293
    }),
  ],
  'ChipMY9866ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9866ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:48095
 */
export const ChipMY9866ExtendProperty: t.Type<
  ChipMY9866ExtendProperty,
  ChipMY9866ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMY9866ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMY9866ExtendProperty') }),
  ],
  'ChipMY9866ExtendProperty',
);
export interface ChipMY9866ExtendPropertyBase extends ChipBaseExtendPropey {
  IsAdvancedMode?: boolean;
  RActionSpeed?: number;
  GActionSpeed?: number;
  BActionSpeed?: number;
  RBlankingFunction?: number;
  GBlankingFunction?: number;
  BBlankingFunction?: number;
  RQuicklyOpenFunction?: number;
  GQuicklyOpenFunction?: number;
  BQuicklyOpenFunction?: number;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
}
export interface ChipMY9866ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsAdvancedMode?: boolean;
  RActionSpeed?: number;
  GActionSpeed?: number;
  BActionSpeed?: number;
  RBlankingFunction?: number;
  GBlankingFunction?: number;
  BBlankingFunction?: number;
  RQuicklyOpenFunction?: number;
  GQuicklyOpenFunction?: number;
  BQuicklyOpenFunction?: number;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
}
export interface ChipMY9866ExtendProperty extends ChipMY9866ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMY9866ExtendProperty';
}
export interface ChipMY9866ExtendPropertyEncoded extends ChipMY9866ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMY9866ExtendProperty';
}
