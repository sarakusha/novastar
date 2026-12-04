import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICN2038SExtendPropertyBase: t.Type<
  ChipICN2038SExtendPropertyBase,
  ChipICN2038SExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RWhiteBalance: common.Int32_16, // #46425
      GWhiteBalance: common.Int32_16, // #46445
      BWhiteBalance: common.Int32_16, // #47096
      HandUpdata: common.Bool_true,
    }),
    t.partial({
      IsAdvancedMode: common.Bool, // #46399
      IsDeadPix: common.Bool, // #46465
      RGainPoint: common.Int32, // #46485
      GGainPoint: common.Int32, // #46498
      BGainPoint: common.Int32, // #46511
      RConstantCurrent: common.Int32, // #46524
      GConstantCurrent: common.Int32, // #46537
      BConstantCurrent: common.Int32, // #46550
      ROESignalSelect: common.Int32, // #46563
      GOESignalSelect: common.Int32, // #46576
      BOESignalSelect: common.Int32, // #46589
      REnableSignalSelect: common.Bool, // #46602
      GEnableSignalSelect: common.Bool, // #46615
      BEnableSignalSelect: common.Bool, // #46628
      RDelayTime: common.Int32, // #46641
      GDelayTime: common.Int32, // #46654
      BDelayTime: common.Int32, // #46667
      RBlankingSignalSelect: common.Int32, // #46680
      GBlankingSignalSelect: common.Int32, // #46693
      BBlankingSignalSelect: common.Int32, // #46706
      RFallingTimeSelect: common.Int32, // #46719
      GFallingTimeSelect: common.Int32, // #46732
      BFallingTimeSelect: common.Int32, // #46745
      RLATCHSelect: common.Int32, // #46758
      GLATCHSelect: common.Int32, // #46771
      BLATCHSelect: common.Int32, // #46784
      RAMSelect: common.Int32, // #46797
      GAMSelect: common.Int32, // #46810
      BAMSelect: common.Int32, // #46823
      RAMSignalSelect: common.Bool, // #46836
      GAMSignalSelect: common.Bool, // #46849
      BAMSignalSelect: common.Bool, // #46862
      RCurrentRangSelect: common.Int32, // #46875
      GCurrentRangSelect: common.Int32, // #46888
      BCurrentRangSelect: common.Int32, // #46901
      RCLKtoSDOSelect: common.Int32, // #46914
      GCLKtoSDOSelect: common.Int32, // #46927
      BCLKtoSDOSelect: common.Int32, // #46940
      ROEWidthSelect: common.Int32, // #46953
      GOEWidthSelect: common.Int32, // #46966
      BOEWidthSelect: common.Int32, // #46979
      RedRegValueConfigFirst: common.UInt16, // #46992
      GreenRegValueConfigFirst: common.UInt16, // #47005
      BlueRegValueConfigFirst: common.UInt16, // #47018
      VRedRegValueConfigFirst: common.UInt16, // #47031
      RedRegValueConfigSecond: common.UInt16, // #47044
      GreenRegValueConfigSecond: common.UInt16, // #47057
      BlueRegValueConfigSecond: common.UInt16, // #47070
      VRedRegValueConfigSecond: common.UInt16, // #47083
      BlankingMode: common.Int32,
    }),
  ],
  'ChipICN2038SExtendPropertyBase',
);
/**
 * Codec for {@link ChipICN2038SExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:46290
 */
export const ChipICN2038SExtendProperty: t.Type<
  ChipICN2038SExtendProperty,
  ChipICN2038SExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICN2038SExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICN2038SExtendProperty') }),
  ],
  'ChipICN2038SExtendProperty',
);
export interface ChipICN2038SExtendPropertyBase extends ChipBaseExtendPropey {
  IsAdvancedMode?: boolean;
  IsDeadPix?: boolean;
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
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
  RedRegValueConfigSecond?: number;
  GreenRegValueConfigSecond?: number;
  BlueRegValueConfigSecond?: number;
  VRedRegValueConfigSecond?: number;
  BlankingMode?: number;
  HandUpdata: boolean;
}
export interface ChipICN2038SExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsAdvancedMode?: boolean;
  IsDeadPix?: boolean;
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
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
  RedRegValueConfigSecond?: number;
  GreenRegValueConfigSecond?: number;
  BlueRegValueConfigSecond?: number;
  VRedRegValueConfigSecond?: number;
  BlankingMode?: number;
  HandUpdata: boolean;
}
export interface ChipICN2038SExtendProperty extends ChipICN2038SExtendPropertyBase {
  '@_xsi:type'?: 'ChipICN2038SExtendProperty';
}
export interface ChipICN2038SExtendPropertyEncoded extends ChipICN2038SExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICN2038SExtendProperty';
}
