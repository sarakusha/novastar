import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipMY9866ExtendPropertyBase: t.Type<
  ChipMY9866ExtendPropertyBase,
  ChipMY9866ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsAdvancedMode: common.Bool, // #45733
      RActionSpeed: common.Int32, // #45746
      GActionSpeed: common.Int32, // #45759
      BActionSpeed: common.Int32, // #45772
      RBlankingFunction: common.Int32, // #45785
      GBlankingFunction: common.Int32, // #45798
      BBlankingFunction: common.Int32, // #45811
      RQuicklyOpenFunction: common.Int32, // #45824
      GQuicklyOpenFunction: common.Int32, // #45837
      BQuicklyOpenFunction: common.Int32, // #45850
      RedRegValueConfigFirst: common.UInt16, // #45863
      GreenRegValueConfigFirst: common.UInt16, // #45876
      BlueRegValueConfigFirst: common.UInt16, // #45889
      VRedRegValueConfigFirst: common.UInt16, // #45902
    }),
  ],
  'ChipMY9866ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9866ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:45703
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
export type ChipMY9866ExtendPropertyBaseEncoded = ChipMY9866ExtendPropertyBase;
export interface ChipMY9866ExtendProperty extends ChipMY9866ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMY9866ExtendProperty';
}
export type ChipMY9866ExtendPropertyEncoded = ChipMY9866ExtendProperty;
