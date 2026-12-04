import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16237ExtendPropertyBase: t.Type<
  ChipSM16237ExtendPropertyBase,
  ChipSM16237ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RUnderEliminateGhostOne: common.Int32_5, // #61512
      GUnderEliminateGhostOne: common.Int32_5, // #61525
      BUnderEliminateGhostOne: common.Int32_5, // #61538
      RUnderEliminateGhostTwo: common.Int32_4, // #61551
      GUnderEliminateGhostTwo: common.Int32_4, // #61564
      BUnderEliminateGhostTwo: common.Int32_4, // #61590
      GOffsetCompsation: common.Int32_1, // #61603
      BOffsetCompsation: common.Int32_1, // #61629
      GFirstCompsation: common.Int32_6, // #61642
      BFirstCompsation: common.Int32_6, // #61655
      SwapErrorPoint: common.UInt8_16, // #61668
      RSwapErrorPoint: common.UInt8_31, // #61681
      GSwapErrorPoint: common.UInt8_31, // #61694
      BSwapErrorPoint: common.UInt8_31,
    }),
    t.partial({
      ROffsetCompsation: common.Int32, // #61616
      RFirstCompsation: common.Int32, // #61707
      IsAdvancedMode: common.Bool, // #61720
      RedRegValueConfigFirst: common.UInt16, // #61733
      GreenRegValueConfigFirst: common.UInt16, // #61746
      BlueRegValueConfigFirst: common.UInt16, // #61759
      VRedRegValueConfigFirst: common.UInt16, // #61772
      RedRegValueConfigSecond: common.UInt16, // #61785
      GreenRegValueConfigSecond: common.UInt16, // #61798
      BlueRegValueConfigSecond: common.UInt16, // #61811
      VRedRegValueConfigSecond: common.UInt16,
    }),
  ],
  'ChipSM16237ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16237ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:61461
 */
export const ChipSM16237ExtendProperty: t.Type<
  ChipSM16237ExtendProperty,
  ChipSM16237ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16237ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16237ExtendProperty') }),
  ],
  'ChipSM16237ExtendProperty',
);
export interface ChipSM16237ExtendPropertyBase extends ChipBaseExtendPropey {
  RUnderEliminateGhostOne: number;
  GUnderEliminateGhostOne: number;
  BUnderEliminateGhostOne: number;
  RUnderEliminateGhostTwo: number;
  GUnderEliminateGhostTwo: number;
  BUnderEliminateGhostTwo: number;
  ROffsetCompsation?: number;
  GOffsetCompsation: number;
  BOffsetCompsation: number;
  RFirstCompsation?: number;
  GFirstCompsation: number;
  BFirstCompsation: number;
  SwapErrorPoint: number;
  RSwapErrorPoint: number;
  GSwapErrorPoint: number;
  BSwapErrorPoint: number;
  IsAdvancedMode?: boolean;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
  RedRegValueConfigSecond?: number;
  GreenRegValueConfigSecond?: number;
  BlueRegValueConfigSecond?: number;
  VRedRegValueConfigSecond?: number;
}
export interface ChipSM16237ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RUnderEliminateGhostOne: number;
  GUnderEliminateGhostOne: number;
  BUnderEliminateGhostOne: number;
  RUnderEliminateGhostTwo: number;
  GUnderEliminateGhostTwo: number;
  BUnderEliminateGhostTwo: number;
  ROffsetCompsation?: number;
  GOffsetCompsation: number;
  BOffsetCompsation: number;
  RFirstCompsation?: number;
  GFirstCompsation: number;
  BFirstCompsation: number;
  SwapErrorPoint: number;
  RSwapErrorPoint: number;
  GSwapErrorPoint: number;
  BSwapErrorPoint: number;
  IsAdvancedMode?: boolean;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
  RedRegValueConfigSecond?: number;
  GreenRegValueConfigSecond?: number;
  BlueRegValueConfigSecond?: number;
  VRedRegValueConfigSecond?: number;
}
export interface ChipSM16237ExtendProperty extends ChipSM16237ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16237ExtendProperty';
}
export interface ChipSM16237ExtendPropertyEncoded extends ChipSM16237ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16237ExtendProperty';
}
