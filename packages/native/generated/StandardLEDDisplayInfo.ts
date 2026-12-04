import * as t from 'io-ts';
import * as common from '../lib/common';
import { LEDDisplyType, LEDDisplyTypeEnum } from './LEDDisplyType'; // import
import { ScanBoardRegionInfo } from './ScanBoardRegionInfo'; // import
import { ScreenAdjustParams } from './ScreenAdjustParams'; // import
import { VirtualModeParams } from './VirtualModeParams'; // import
import { VirtualModeType, VirtualModeTypeEnum } from './VirtualModeType'; // import
/**
 * Codec for interface {@link StandardLEDDisplayInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:71829
 */
export const StandardLEDDisplayInfo = t.intersection(
  [
    t.type({
      ScanBoardCols: common.UInt16_1, // #71892
      ScanBoardRows: common.UInt16_1, // #71959
      ScannerRegionList: common.XMLArray(ScanBoardRegionInfo, 'ScanBoardRegionInfo'),
    }),
    t.partial({
      X: common.UInt16, // #71834
      Y: common.UInt16, // #71836
      DVIOffest: t.record(common.Int32, common.PointFromString), // #71838
      UUID: t.string, // #71852
      IsOpen18Bit: common.Bool, // #71854
      IsOpenClearview: common.Bool, // #71866
      Type: LEDDisplyType, // #71878
      VirtualMode: VirtualModeType, // #71904
      ScannerCount: common.Int32, // #71916
      ScrAdjustParams: ScreenAdjustParams, // #71947
      VirtualModeParams,
    }),
  ],
  'StandardLEDDisplayInfo',
);
export interface StandardLEDDisplayInfo extends t.TypeOf<typeof StandardLEDDisplayInfo> {
  Type?: LEDDisplyTypeEnum;
  VirtualMode?: VirtualModeTypeEnum;
  ScrAdjustParams?: ScreenAdjustParams;
  VirtualModeParams?: VirtualModeParams;
}
