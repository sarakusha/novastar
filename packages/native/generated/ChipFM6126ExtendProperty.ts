import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6126ExtendPropertyBase: t.Type<
  ChipFM6126ExtendPropertyBase,
  ChipFM6126ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RWhiteBalance: common.Int32_16, // #47320
      GWhiteBalance: common.Int32_16, // #47340
      BWhiteBalance: common.Int32_16, // #47874
      RedRegValueConfigFirst: common.UInt16_65474, // #47887
      GreenRegValueConfigFirst: common.UInt16_65474, // #47900
      BlueRegValueConfigFirst: common.UInt16_65474, // #47926
      RedRegValueConfigSecond: common.UInt16_30818, // #47939
      GreenRegValueConfigSecond: common.UInt16_28770, // #47952
      BlueRegValueConfigSecond: common.UInt16_26722, // #47991
      HandUpdata: common.Bool_true,
    }),
    t.partial({
      IsAdvancedMode: common.Bool, // #47360
      RGainPoint: common.Int32, // #47380
      GGainPoint: common.Int32, // #47393
      BGainPoint: common.Int32, // #47406
      RConstantCurrent: common.Int32, // #47419
      GConstantCurrent: common.Int32, // #47432
      BConstantCurrent: common.Int32, // #47445
      ROESignalSelect: common.Int32, // #47458
      GOESignalSelect: common.Int32, // #47471
      BOESignalSelect: common.Int32, // #47484
      REnableSignalSelect: common.Bool, // #47497
      GEnableSignalSelect: common.Bool, // #47510
      BEnableSignalSelect: common.Bool, // #47523
      RDelayTime: common.Int32, // #47536
      GDelayTime: common.Int32, // #47549
      BDelayTime: common.Int32, // #47562
      RBlankingSignalSelect: common.Int32, // #47575
      GBlankingSignalSelect: common.Int32, // #47588
      BBlankingSignalSelect: common.Int32, // #47601
      RFallingTimeSelect: common.Int32, // #47614
      GFallingTimeSelect: common.Int32, // #47627
      BFallingTimeSelect: common.Int32, // #47640
      RLATCHSelect: common.Int32, // #47653
      GLATCHSelect: common.Int32, // #47666
      BLATCHSelect: common.Int32, // #47679
      RAMSelect: common.Int32, // #47692
      GAMSelect: common.Int32, // #47705
      BAMSelect: common.Int32, // #47718
      RAMSignalSelect: common.Bool, // #47731
      GAMSignalSelect: common.Bool, // #47744
      BAMSignalSelect: common.Bool, // #47757
      RCurrentRangSelect: common.Int32, // #47770
      GCurrentRangSelect: common.Int32, // #47783
      BCurrentRangSelect: common.Int32, // #47796
      RCLKtoSDOSelect: common.Int32, // #47809
      GCLKtoSDOSelect: common.Int32, // #47822
      BCLKtoSDOSelect: common.Int32, // #47835
      ROEWidthSelect: common.Int32, // #47848
      GOEWidthSelect: common.Int32, // #47861
      BOEWidthSelect: common.Int32, // #47913
      VRedRegValueConfigFirst: common.UInt16, // #47965
      VRedRegValueConfigSecond: common.UInt16, // #47978
      BlankingMode: common.Int32,
    }),
  ],
  'ChipFM6126ExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6126ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:47200
 */
export const ChipFM6126ExtendProperty: t.Type<
  ChipFM6126ExtendProperty,
  ChipFM6126ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6126ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6126ExtendProperty') }),
  ],
  'ChipFM6126ExtendProperty',
);
export interface ChipFM6126ExtendPropertyBase extends ChipBaseExtendPropey {
  IsAdvancedMode?: boolean;
  RWhiteBalance: number;
  GWhiteBalance: number;
  BWhiteBalance: number;
  RGainPoint?: number;
  GGainPoint?: number;
  BGainPoint?: number;
  RConstantCurrent?: number;
  GConstantCurrent?: number;
  BConstantCurrent?: number;
  ROESignalSelect?: number;
  GOESignalSelect?: number;
  BOESignalSelect?: number;
  REnableSignalSelect?: boolean;
  GEnableSignalSelect?: boolean;
  BEnableSignalSelect?: boolean;
  RDelayTime?: number;
  GDelayTime?: number;
  BDelayTime?: number;
  RBlankingSignalSelect?: number;
  GBlankingSignalSelect?: number;
  BBlankingSignalSelect?: number;
  RFallingTimeSelect?: number;
  GFallingTimeSelect?: number;
  BFallingTimeSelect?: number;
  RLATCHSelect?: number;
  GLATCHSelect?: number;
  BLATCHSelect?: number;
  RAMSelect?: number;
  GAMSelect?: number;
  BAMSelect?: number;
  RAMSignalSelect?: boolean;
  GAMSignalSelect?: boolean;
  BAMSignalSelect?: boolean;
  RCurrentRangSelect?: number;
  GCurrentRangSelect?: number;
  BCurrentRangSelect?: number;
  RCLKtoSDOSelect?: number;
  GCLKtoSDOSelect?: number;
  BCLKtoSDOSelect?: number;
  ROEWidthSelect?: number;
  GOEWidthSelect?: number;
  BOEWidthSelect?: number;
  RedRegValueConfigFirst: number;
  GreenRegValueConfigFirst: number;
  BlueRegValueConfigFirst: number;
  VRedRegValueConfigFirst?: number;
  RedRegValueConfigSecond: number;
  GreenRegValueConfigSecond: number;
  BlueRegValueConfigSecond: number;
  VRedRegValueConfigSecond?: number;
  BlankingMode?: number;
  HandUpdata: boolean;
}
export interface ChipFM6126ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsAdvancedMode?: boolean;
  RWhiteBalance: number;
  GWhiteBalance: number;
  BWhiteBalance: number;
  RGainPoint?: number;
  GGainPoint?: number;
  BGainPoint?: number;
  RConstantCurrent?: number;
  GConstantCurrent?: number;
  BConstantCurrent?: number;
  ROESignalSelect?: number;
  GOESignalSelect?: number;
  BOESignalSelect?: number;
  REnableSignalSelect?: boolean;
  GEnableSignalSelect?: boolean;
  BEnableSignalSelect?: boolean;
  RDelayTime?: number;
  GDelayTime?: number;
  BDelayTime?: number;
  RBlankingSignalSelect?: number;
  GBlankingSignalSelect?: number;
  BBlankingSignalSelect?: number;
  RFallingTimeSelect?: number;
  GFallingTimeSelect?: number;
  BFallingTimeSelect?: number;
  RLATCHSelect?: number;
  GLATCHSelect?: number;
  BLATCHSelect?: number;
  RAMSelect?: number;
  GAMSelect?: number;
  BAMSelect?: number;
  RAMSignalSelect?: boolean;
  GAMSignalSelect?: boolean;
  BAMSignalSelect?: boolean;
  RCurrentRangSelect?: number;
  GCurrentRangSelect?: number;
  BCurrentRangSelect?: number;
  RCLKtoSDOSelect?: number;
  GCLKtoSDOSelect?: number;
  BCLKtoSDOSelect?: number;
  ROEWidthSelect?: number;
  GOEWidthSelect?: number;
  BOEWidthSelect?: number;
  RedRegValueConfigFirst: number;
  GreenRegValueConfigFirst: number;
  BlueRegValueConfigFirst: number;
  VRedRegValueConfigFirst?: number;
  RedRegValueConfigSecond: number;
  GreenRegValueConfigSecond: number;
  BlueRegValueConfigSecond: number;
  VRedRegValueConfigSecond?: number;
  BlankingMode?: number;
  HandUpdata: boolean;
}
export interface ChipFM6126ExtendProperty extends ChipFM6126ExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6126ExtendProperty';
}
export interface ChipFM6126ExtendPropertyEncoded extends ChipFM6126ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6126ExtendProperty';
}
