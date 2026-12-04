import * as t from 'io-ts';
import * as common from '../lib/common';
import { ClearViewInfo } from './ClearViewInfo'; // import
/**
 * Codec for interface {@link ScreenPortAddrInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:73346
 */
export const ScreenPortAddrInfo = t.partial(
  {
    SenderIndex: common.UInt8, // #73347
    PortIndex: common.UInt8, // #73349
    LoadScannerCount: common.Int32, // #73351
    MaxConnectIndex: common.Int32, // #73353
    MinConnectIndex: common.Int32, // #73355
    CurIsOpen18Bit: common.Bool, // #73357
    CurIsOpenClearview: common.Bool, // #73359
    ClearViewInfo, // #73361
  },
  'ScreenPortAddrInfo',
);
export interface ScreenPortAddrInfo extends t.TypeOf<typeof ScreenPortAddrInfo> {
  ClearViewInfo?: ClearViewInfo;
}
