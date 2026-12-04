import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link DecodeParamCbb}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.DMLayer.Object.DecodeParamCbb.decompiled.cs:7
 */
export const DecodeParamCbb = t.intersection(
  [
    t.type({
      ABCDCode: common.withDefault(common.UInt32, 27), // #8
      TimingTableMultiple: common.withDefault(common.UInt32, 16), // #14
      TimingComEn: common.Bool_false, // #17
      TimingConfigMode: common.UInt32_0, // #20
      DecodeParallel: common.UInt32_0, // #74
      TimingTableScanSwitchMultiple: common.withDefault(common.UInt32, 1), // #86
      BalnkStartTimecbb: common.Int32_1, // #89
      BlankTimeSend: common.withDefault(common.Int32, 1200), // #92
      RowChangPointEndLabCbbSend: common.Int32_240, // #95
      RowCtrlEndSend: common.withDefault(common.Int32, 800), // #98
      BalnkStartTimecbbSend: common.Int32_8, // #101
      DecodeRamTableA: common.XMLArray(common.UInt16, 'char'), // #104
      DecodeRamTableB: common.XMLArray(common.UInt16, 'char'), // #107
      DecodeRamTableC: common.XMLArray(common.UInt16, 'char'),
    }),
    t.partial({
      DecodACfgPhase: common.UInt32, // #23
      LoopStart0: common.UInt32, // #26
      LoopEnd0: common.UInt32, // #29
      LoopNum0: common.UInt32, // #32
      LoopStart1: common.UInt32, // #35
      LoopEnd1: common.UInt32, // #38
      LoopNum1: common.UInt32, // #41
      LoopStart2: common.UInt32, // #44
      LoopEnd2: common.UInt32, // #47
      LoopNum2: common.UInt32, // #50
      LoopStart3: common.UInt32, // #53
      LoopEnd3: common.UInt32, // #56
      LoopNum3: common.UInt32, // #59
      LoopStart4: common.UInt32, // #62
      LoopEnd4: common.UInt32, // #65
      LoopNum4: common.UInt32, // #68
      ScanSwitchBaseAddr: common.UInt32, // #71
      FirstScanSwitchBaseAddr: common.UInt32, // #77
      BlankTime: common.Int32, // #80
      RowChangPointEndLabCbb: common.Int32, // #83
      RowCtrlEnd: common.Int32, // #110
      RepeateDecodeEn: common.Int32, // #113
      ICSerialNumber: common.Int32, // #116
      BadPointRepeateDecodeEn: common.Int32, // #119
      BadPointDecodeRepeateCount: common.Int32,
    }),
  ],
  'DecodeParamCbb',
);
export interface DecodeParamCbb extends t.TypeOf<typeof DecodeParamCbb> {}
