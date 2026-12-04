import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6127ExtendPropertyBase: t.Type<
  ChipFM6127ExtendPropertyBase,
  ChipFM6127ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RedRegValueConfigFirst: common.UInt16_65474, // #2823
      GreenRegValueConfigFirst: common.UInt16_65474, // #2825
      BlueRegValueConfigFirst: common.UInt16_65474, // #2827
      VRedRegValueConfigFirst: common.UInt16_65474, // #2829
      RedRegValueConfigSecond: common.UInt16_30818, // #2831
      GreenRegValueConfigSecond: common.UInt16_28770, // #2833
      BlueRegValueConfigSecond: common.UInt16_26722, // #2835
      VRedRegValueConfigSecond: common.UInt16_30818, // #2837
      RedRegValueConfigThird: common.UInt16_3841, // #2839
      GreenRegValueConfigThird: common.UInt16_3841, // #2841
      BlueRegValueConfigThird: common.UInt16_3841, // #2843
      VRedRegValueConfigThird: common.UInt16_3841, // #2845
      RedRegValueConfigFourth: common.UInt16_65474, // #2847
      GreenRegValueConfigFourth: common.UInt16_65474, // #2849
      BlueRegValueConfigFourth: common.UInt16_65474, // #2851
      VRedRegValueConfigFourth: common.UInt16_65474, // #2853
      IsAdvancedMode: common.Bool_true,
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #2819
      ChipLibVersion: common.UInt8,
    }),
  ],
  'ChipFM6127ExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6127ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6127.decompiled.cs:2810
 */
export const ChipFM6127ExtendProperty: t.Type<
  ChipFM6127ExtendProperty,
  ChipFM6127ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6127ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6127ExtendProperty') }),
  ],
  'ChipFM6127ExtendProperty',
);
export interface ChipFM6127ExtendPropertyBase extends ChipBaseExtendPropey {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RedRegValueConfigFirst: number;
  GreenRegValueConfigFirst: number;
  BlueRegValueConfigFirst: number;
  VRedRegValueConfigFirst: number;
  RedRegValueConfigSecond: number;
  GreenRegValueConfigSecond: number;
  BlueRegValueConfigSecond: number;
  VRedRegValueConfigSecond: number;
  RedRegValueConfigThird: number;
  GreenRegValueConfigThird: number;
  BlueRegValueConfigThird: number;
  VRedRegValueConfigThird: number;
  RedRegValueConfigFourth: number;
  GreenRegValueConfigFourth: number;
  BlueRegValueConfigFourth: number;
  VRedRegValueConfigFourth: number;
  IsAdvancedMode: boolean;
}
export interface ChipFM6127ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RedRegValueConfigFirst: number;
  GreenRegValueConfigFirst: number;
  BlueRegValueConfigFirst: number;
  VRedRegValueConfigFirst: number;
  RedRegValueConfigSecond: number;
  GreenRegValueConfigSecond: number;
  BlueRegValueConfigSecond: number;
  VRedRegValueConfigSecond: number;
  RedRegValueConfigThird: number;
  GreenRegValueConfigThird: number;
  BlueRegValueConfigThird: number;
  VRedRegValueConfigThird: number;
  RedRegValueConfigFourth: number;
  GreenRegValueConfigFourth: number;
  BlueRegValueConfigFourth: number;
  VRedRegValueConfigFourth: number;
  IsAdvancedMode: boolean;
}
export interface ChipFM6127ExtendProperty extends ChipFM6127ExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6127ExtendProperty';
}
export interface ChipFM6127ExtendPropertyEncoded extends ChipFM6127ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6127ExtendProperty';
}
