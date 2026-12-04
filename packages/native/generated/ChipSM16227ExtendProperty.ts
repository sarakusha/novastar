import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16227ExtendPropertyBase: t.Type<
  ChipSM16227ExtendPropertyBase,
  ChipSM16227ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RUnderEliminateGhostOne: common.Int32, // #61198
      GUnderEliminateGhostOne: common.Int32, // #61211
      BUnderEliminateGhostOne: common.Int32, // #61224
      RUnderEliminateGhostTwo: common.Int32, // #61237
      GUnderEliminateGhostTwo: common.Int32, // #61250
      BUnderEliminateGhostTwo: common.Int32, // #61263
      ROffsetCompsation: common.Int32, // #61276
      GOffsetCompsation: common.Int32, // #61289
      BOffsetCompsation: common.Int32, // #61302
      RFirstCompsation: common.Int32, // #61315
      GFirstCompsation: common.Int32, // #61328
      BFirstCompsation: common.Int32, // #61341
      IsAdvancedMode: common.Bool, // #61354
      RedRegValueConfigFirst: common.UInt16, // #61367
      GreenRegValueConfigFirst: common.UInt16, // #61380
      BlueRegValueConfigFirst: common.UInt16, // #61393
      VRedRegValueConfigFirst: common.UInt16, // #61406
    }),
  ],
  'ChipSM16227ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16227ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:61163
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
export interface ChipSM16227ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipSM16227ExtendProperty extends ChipSM16227ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16227ExtendProperty';
}
export interface ChipSM16227ExtendPropertyEncoded extends ChipSM16227ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16227ExtendProperty';
}
