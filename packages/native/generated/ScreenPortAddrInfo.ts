import * as t from 'io-ts';
import * as common from '../lib/common';
import { ClearViewInfo } from './ClearViewInfo'; // import
/**
 * Codec for interface {@link ScreenPortAddrInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:70789
 */
export const ScreenPortAddrInfo = t.partial(
  {
    SenderIndex: common.UInt8, // #70790
    PortIndex: common.UInt8, // #70792
    LoadScannerCount: common.Int32, // #70794
    MaxConnectIndex: common.Int32, // #70796
    MinConnectIndex: common.Int32, // #70798
    CurIsOpen18Bit: common.Bool, // #70800
    CurIsOpenClearview: common.Bool, // #70802
    ClearViewInfo, // #70804
  },
  'ScreenPortAddrInfo',
);
export interface ScreenPortAddrInfo extends t.TypeOf<typeof ScreenPortAddrInfo> {
  ClearViewInfo?: ClearViewInfo;
}
