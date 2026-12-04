import * as t from 'io-ts';
import * as common from '../lib/common';
import { LEDDisplyType, LEDDisplyTypeEnum } from './LEDDisplyType'; // import
import { PortScanBoardInfo } from './PortScanBoardInfo'; // import
import { ScreenAdjustParams } from './ScreenAdjustParams'; // import
import { VirtualModeParams } from './VirtualModeParams'; // import
import { VirtualModeType, VirtualModeTypeEnum } from './VirtualModeType'; // import
/**
 * Codec for interface {@link SimpleLEDDisplayInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:71115
 */
export const SimpleLEDDisplayInfo = t.intersection(
  [
    t.type({
      PixelColsInScanBd: common.UInt16_32, // #71169
      PixelRowsInScanBd: common.UInt16_32, // #71265
      PortScanBdInfoList: common.XMLArray(PortScanBoardInfo, 'PortScanBoardInfo'),
    }),
    t.partial({
      X: common.UInt16, // #71161
      Y: common.UInt16, // #71163
      ScanBdCols: common.UInt16, // #71165
      ScanBdRows: common.UInt16, // #71171
      SenderIndex: common.UInt8, // #71173
      VirtualModeParams, // #71187
      UUID: t.string, // #71199
      IsOpen18Bit: common.Bool, // #71201
      IsOpenClearview: common.Bool, // #71213
      Type: LEDDisplyType, // #71225
      VirtualMode: VirtualModeType, // #71227
      PortCols: common.UInt8, // #71239
      PortRows: common.UInt8, // #71251
      ScannerCount: common.Int32, // #71263
      ScrAdjustParams: ScreenAdjustParams,
    }),
  ],
  'SimpleLEDDisplayInfo',
);
export interface SimpleLEDDisplayInfo extends t.TypeOf<typeof SimpleLEDDisplayInfo> {
  VirtualModeParams?: VirtualModeParams;
  Type?: LEDDisplyTypeEnum;
  VirtualMode?: VirtualModeTypeEnum;
  ScrAdjustParams?: ScreenAdjustParams;
}
