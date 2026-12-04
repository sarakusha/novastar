import * as t from 'io-ts';
import * as common from '../lib/common';
import { LEDDisplyType, LEDDisplyTypeEnum } from './LEDDisplyType'; // import
import { ScanBoardRegionInfo } from './ScanBoardRegionInfo'; // import
import { ScreenAdjustParams } from './ScreenAdjustParams'; // import
import { VirtualModeParams } from './VirtualModeParams'; // import
import { VirtualModeType, VirtualModeTypeEnum } from './VirtualModeType'; // import
/**
 * Codec for interface {@link ComplexLEDDisplayInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:72605
 */
export const ComplexLEDDisplayInfo = t.intersection(
  [
    t.type({
      ScanBoardRegionInfoList: common.XMLArray(ScanBoardRegionInfo, 'ScanBoardRegionInfo'),
    }),
    t.partial({
      IsOpen18Bit: common.Bool, // #72618
      IsOpenClearview: common.Bool, // #72630
      UUID: t.string, // #72642
      VirtualModeParams, // #72644
      Type: LEDDisplyType, // #72656
      VirtualMode: VirtualModeType, // #72670
      ScannerCount: common.Int32, // #72682
      ScrAdjustParams: ScreenAdjustParams, // #72694
      DVIOffest: t.record(common.Int32, common.PointFromString),
    }),
  ],
  'ComplexLEDDisplayInfo',
);
export interface ComplexLEDDisplayInfo extends t.TypeOf<typeof ComplexLEDDisplayInfo> {
  VirtualModeParams?: VirtualModeParams;
  Type?: LEDDisplyTypeEnum;
  VirtualMode?: VirtualModeTypeEnum;
  ScrAdjustParams?: ScreenAdjustParams;
}
