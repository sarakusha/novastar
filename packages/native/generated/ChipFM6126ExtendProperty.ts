import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipFM6126ExtendPropertyBase: t.Type<
  ChipFM6126ExtendPropertyBase,
  ChipFM6126ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RWhiteBalance: common.Int32_16, // #44929
      GWhiteBalance: common.Int32_16, // #44949
      BWhiteBalance: common.Int32_16, // #45483
      RedRegValueConfigFirst: common.UInt16_65474, // #45496
      GreenRegValueConfigFirst: common.UInt16_65474, // #45509
      BlueRegValueConfigFirst: common.UInt16_65474, // #45535
      RedRegValueConfigSecond: common.UInt16_30818, // #45548
      GreenRegValueConfigSecond: common.UInt16_28770, // #45561
      BlueRegValueConfigSecond: common.UInt16_26722, // #45600
      HandUpdata: common.Bool_true,
    }),
    t.partial({
      IsAdvancedMode: common.Bool, // #44969
      RGainPoint: common.Int32, // #44989
      GGainPoint: common.Int32, // #45002
      BGainPoint: common.Int32, // #45015
      RConstantCurrent: common.Int32, // #45028
      GConstantCurrent: common.Int32, // #45041
      BConstantCurrent: common.Int32, // #45054
      ROESignalSelect: common.Int32, // #45067
      GOESignalSelect: common.Int32, // #45080
      BOESignalSelect: common.Int32, // #45093
      REnableSignalSelect: common.Bool, // #45106
      GEnableSignalSelect: common.Bool, // #45119
      BEnableSignalSelect: common.Bool, // #45132
      RDelayTime: common.Int32, // #45145
      GDelayTime: common.Int32, // #45158
      BDelayTime: common.Int32, // #45171
      RBlankingSignalSelect: common.Int32, // #45184
      GBlankingSignalSelect: common.Int32, // #45197
      BBlankingSignalSelect: common.Int32, // #45210
      RFallingTimeSelect: common.Int32, // #45223
      GFallingTimeSelect: common.Int32, // #45236
      BFallingTimeSelect: common.Int32, // #45249
      RLATCHSelect: common.Int32, // #45262
      GLATCHSelect: common.Int32, // #45275
      BLATCHSelect: common.Int32, // #45288
      RAMSelect: common.Int32, // #45301
      GAMSelect: common.Int32, // #45314
      BAMSelect: common.Int32, // #45327
      RAMSignalSelect: common.Bool, // #45340
      GAMSignalSelect: common.Bool, // #45353
      BAMSignalSelect: common.Bool, // #45366
      RCurrentRangSelect: common.Int32, // #45379
      GCurrentRangSelect: common.Int32, // #45392
      BCurrentRangSelect: common.Int32, // #45405
      RCLKtoSDOSelect: common.Int32, // #45418
      GCLKtoSDOSelect: common.Int32, // #45431
      BCLKtoSDOSelect: common.Int32, // #45444
      ROEWidthSelect: common.Int32, // #45457
      GOEWidthSelect: common.Int32, // #45470
      BOEWidthSelect: common.Int32, // #45522
      VRedRegValueConfigFirst: common.UInt16, // #45574
      VRedRegValueConfigSecond: common.UInt16, // #45587
      BlankingMode: common.Int32,
    }),
  ],
  'ChipFM6126ExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6126ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:44808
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
export type ChipFM6126ExtendPropertyBaseEncoded = ChipFM6126ExtendPropertyBase;
export interface ChipFM6126ExtendProperty extends ChipFM6126ExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6126ExtendProperty';
}
export type ChipFM6126ExtendPropertyEncoded = ChipFM6126ExtendProperty;
