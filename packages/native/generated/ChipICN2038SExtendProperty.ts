import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipICN2038SExtendPropertyBase: t.Type<
  ChipICN2038SExtendPropertyBase,
  ChipICN2038SExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RWhiteBalance: common.Int32_16, // #44034
      GWhiteBalance: common.Int32_16, // #44054
      BWhiteBalance: common.Int32_16, // #44705
      HandUpdata: common.Bool_true,
    }),
    t.partial({
      IsAdvancedMode: common.Bool, // #44008
      IsDeadPix: common.Bool, // #44074
      RGainPoint: common.Int32, // #44094
      GGainPoint: common.Int32, // #44107
      BGainPoint: common.Int32, // #44120
      RConstantCurrent: common.Int32, // #44133
      GConstantCurrent: common.Int32, // #44146
      BConstantCurrent: common.Int32, // #44159
      ROESignalSelect: common.Int32, // #44172
      GOESignalSelect: common.Int32, // #44185
      BOESignalSelect: common.Int32, // #44198
      REnableSignalSelect: common.Bool, // #44211
      GEnableSignalSelect: common.Bool, // #44224
      BEnableSignalSelect: common.Bool, // #44237
      RDelayTime: common.Int32, // #44250
      GDelayTime: common.Int32, // #44263
      BDelayTime: common.Int32, // #44276
      RBlankingSignalSelect: common.Int32, // #44289
      GBlankingSignalSelect: common.Int32, // #44302
      BBlankingSignalSelect: common.Int32, // #44315
      RFallingTimeSelect: common.Int32, // #44328
      GFallingTimeSelect: common.Int32, // #44341
      BFallingTimeSelect: common.Int32, // #44354
      RLATCHSelect: common.Int32, // #44367
      GLATCHSelect: common.Int32, // #44380
      BLATCHSelect: common.Int32, // #44393
      RAMSelect: common.Int32, // #44406
      GAMSelect: common.Int32, // #44419
      BAMSelect: common.Int32, // #44432
      RAMSignalSelect: common.Bool, // #44445
      GAMSignalSelect: common.Bool, // #44458
      BAMSignalSelect: common.Bool, // #44471
      RCurrentRangSelect: common.Int32, // #44484
      GCurrentRangSelect: common.Int32, // #44497
      BCurrentRangSelect: common.Int32, // #44510
      RCLKtoSDOSelect: common.Int32, // #44523
      GCLKtoSDOSelect: common.Int32, // #44536
      BCLKtoSDOSelect: common.Int32, // #44549
      ROEWidthSelect: common.Int32, // #44562
      GOEWidthSelect: common.Int32, // #44575
      BOEWidthSelect: common.Int32, // #44588
      RedRegValueConfigFirst: common.UInt16, // #44601
      GreenRegValueConfigFirst: common.UInt16, // #44614
      BlueRegValueConfigFirst: common.UInt16, // #44627
      VRedRegValueConfigFirst: common.UInt16, // #44640
      RedRegValueConfigSecond: common.UInt16, // #44653
      GreenRegValueConfigSecond: common.UInt16, // #44666
      BlueRegValueConfigSecond: common.UInt16, // #44679
      VRedRegValueConfigSecond: common.UInt16, // #44692
      BlankingMode: common.Int32,
    }),
  ],
  'ChipICN2038SExtendPropertyBase',
);
/**
 * Codec for {@link ChipICN2038SExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:43899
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
export type ChipICN2038SExtendPropertyBaseEncoded = ChipICN2038SExtendPropertyBase;
export interface ChipICN2038SExtendProperty extends ChipICN2038SExtendPropertyBase {
  '@_xsi:type'?: 'ChipICN2038SExtendProperty';
}
export type ChipICN2038SExtendPropertyEncoded = ChipICN2038SExtendProperty;
