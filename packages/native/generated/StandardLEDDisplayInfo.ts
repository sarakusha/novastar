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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:69355
 */
export const StandardLEDDisplayInfo = t.intersection(
  [
    t.type({
      ScanBoardCols: common.UInt16_1, // #69418
      ScanBoardRows: common.UInt16_1, // #69485
      ScannerRegionList: common.XMLArray(ScanBoardRegionInfo, 'ScanBoardRegionInfo'),
    }),
    t.partial({
      X: common.UInt16, // #69362
      Y: common.UInt16, // #69364
      DVIOffest: t.record(common.Int32, common.PointFromString), // #69366
      IsOpen18Bit: common.Bool, // #69380
      IsOpenClearview: common.Bool, // #69392
      Type: LEDDisplyType, // #69404
      VirtualMode: VirtualModeType, // #69430
      ScannerCount: common.Int32, // #69442
      ScrAdjustParams: ScreenAdjustParams, // #69473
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
