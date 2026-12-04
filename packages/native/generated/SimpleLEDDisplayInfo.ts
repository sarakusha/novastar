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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:68671
 */
export const SimpleLEDDisplayInfo = t.intersection(
  [
    t.type({
      PixelColsInScanBd: common.UInt16_32, // #68725
      PixelRowsInScanBd: common.UInt16_32, // #68819
      PortScanBdInfoList: common.XMLArray(PortScanBoardInfo, 'PortScanBoardInfo'),
    }),
    t.partial({
      X: common.UInt16, // #68717
      Y: common.UInt16, // #68719
      ScanBdCols: common.UInt16, // #68721
      ScanBdRows: common.UInt16, // #68727
      SenderIndex: common.UInt8, // #68729
      VirtualModeParams, // #68743
      IsOpen18Bit: common.Bool, // #68755
      IsOpenClearview: common.Bool, // #68767
      Type: LEDDisplyType, // #68779
      VirtualMode: VirtualModeType, // #68781
      PortCols: common.UInt8, // #68793
      PortRows: common.UInt8, // #68805
      ScannerCount: common.Int32, // #68817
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
