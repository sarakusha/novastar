import * as t from 'io-ts';
import * as common from '../lib/common';
import { ScanBoardConnectType, ScanBoardConnectTypeEnum } from './ScanBoardConnectType'; // import
/**
 * Codec for interface {@link PortScanBoardInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:71118
 */
export const PortScanBoardInfo = t.partial(
  {
    ConnectType: ScanBoardConnectType, // #71119
    PortIndex: common.UInt8, // #71121
    ScanBdBegColNo: common.UInt16, // #71123
    ScanBdBegRowNo: common.UInt16, // #71125
    ScanBdEndColNo: common.UInt16, // #71127
    ScanBdEndRowNo: common.UInt16, // #71129
  },
  'PortScanBoardInfo',
);
export interface PortScanBoardInfo extends t.TypeOf<typeof PortScanBoardInfo> {
  ConnectType?: ScanBoardConnectTypeEnum;
}
