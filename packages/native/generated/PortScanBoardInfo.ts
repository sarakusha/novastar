import * as t from 'io-ts';
import * as common from '../lib/common';
import { ScanBoardConnectType, ScanBoardConnectTypeEnum } from './ScanBoardConnectType'; // import
/**
 * Codec for interface {@link PortScanBoardInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:68672
 */
export const PortScanBoardInfo = t.partial(
  {
    ConnectType: ScanBoardConnectType, // #68675
    PortIndex: common.UInt8, // #68677
    ScanBdBegColNo: common.UInt16, // #68679
    ScanBdBegRowNo: common.UInt16, // #68681
    ScanBdEndColNo: common.UInt16, // #68683
    ScanBdEndRowNo: common.UInt16, // #68685
  },
  'PortScanBoardInfo',
);
export interface PortScanBoardInfo extends t.TypeOf<typeof PortScanBoardInfo> {
  ConnectType?: ScanBoardConnectTypeEnum;
}
