import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipSM16227ExtendPropertyBase: t.Type<
  ChipSM16227ExtendPropertyBase,
  ChipSM16227ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RUnderEliminateGhostOne: common.Int32, // #58807
      GUnderEliminateGhostOne: common.Int32, // #58820
      BUnderEliminateGhostOne: common.Int32, // #58833
      RUnderEliminateGhostTwo: common.Int32, // #58846
      GUnderEliminateGhostTwo: common.Int32, // #58859
      BUnderEliminateGhostTwo: common.Int32, // #58872
      ROffsetCompsation: common.Int32, // #58885
      GOffsetCompsation: common.Int32, // #58898
      BOffsetCompsation: common.Int32, // #58911
      RFirstCompsation: common.Int32, // #58924
      GFirstCompsation: common.Int32, // #58937
      BFirstCompsation: common.Int32, // #58950
      IsAdvancedMode: common.Bool, // #58963
      RedRegValueConfigFirst: common.UInt16, // #58976
      GreenRegValueConfigFirst: common.UInt16, // #58989
      BlueRegValueConfigFirst: common.UInt16, // #59002
      VRedRegValueConfigFirst: common.UInt16, // #59015
    }),
  ],
  'ChipSM16227ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16227ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:58771
 */
export const ChipSM16227ExtendProperty: t.Type<
  ChipSM16227ExtendProperty,
  ChipSM16227ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16227ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16227ExtendProperty') }),
  ],
  'ChipSM16227ExtendProperty',
);
export interface ChipSM16227ExtendPropertyBase extends ChipBaseExtendPropey {
  RUnderEliminateGhostOne?: number;
  GUnderEliminateGhostOne?: number;
  BUnderEliminateGhostOne?: number;
  RUnderEliminateGhostTwo?: number;
  GUnderEliminateGhostTwo?: number;
  BUnderEliminateGhostTwo?: number;
  ROffsetCompsation?: number;
  GOffsetCompsation?: number;
  BOffsetCompsation?: number;
  RFirstCompsation?: number;
  GFirstCompsation?: number;
  BFirstCompsation?: number;
  IsAdvancedMode?: boolean;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
}
export type ChipSM16227ExtendPropertyBaseEncoded = ChipSM16227ExtendPropertyBase;
export interface ChipSM16227ExtendProperty extends ChipSM16227ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16227ExtendProperty';
}
export type ChipSM16227ExtendPropertyEncoded = ChipSM16227ExtendProperty;
