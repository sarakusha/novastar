import * as t from 'io-ts';
import * as common from '../lib/common';
import { CabinetCorrectLocationSize } from './CabinetCorrectLocationSize'; // import
import { DviSelectMode, DviSelectModeEnum } from './DviSelectMode'; // import
import { ScanBoardProperty } from './ScanBoardProperty'; // import
/**
 * Codec for interface {@link ScanBoardRegionInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:70677
 */
export const ScanBoardRegionInfo = t.intersection(
  [
    t.type({
      CoordinateForCabinetJsonStr: common.string_empty, // #70718
      ScreenPointList: common.XMLArray(common.PointFromString, 'Point'), // #70726
      DviSelect: common.withDefault(DviSelectMode, 'DVI'), // #70750
      DVIIndex: common.UInt8_255, // #70798
      Width: common.UInt16_32, // #70810
      Height: common.UInt16_32, // #70898
      TagInfoColor: common.withDefault(t.string, 'Red'),
    }),
    t.partial({
      XInPort: common.UInt16, // #70682
      YInPort: common.UInt16, // #70684
      ScanBoardProperty, // #70720
      RcfgxName: t.string, // #70722
      IsSelectCurrentScan: common.Bool, // #70724
      SenderIndex: common.UInt8, // #70738
      PortIndex: common.UInt8, // #70762
      ConnectIndex: common.UInt16, // #70774
      X: common.UInt16, // #70786
      Y: common.UInt16, // #70822
      IsHasMrvID: common.Bool, // #70834
      MrvID: t.string, // #70846
      FreeRoutConnect: common.UInt16, // #70858
      MrvIDObject: t.UnknownRecord, // #70870
      CabinetCorrectLocationSize, // #70882
      RowIndexInScreen: common.Int32, // #70894
      ColIndexInScreen: common.Int32, // #70896
      TagInfo: common.Bool,
    }),
  ],
  'ScanBoardRegionInfo',
);
export interface ScanBoardRegionInfo extends t.TypeOf<typeof ScanBoardRegionInfo> {
  ScanBoardProperty?: ScanBoardProperty;
  DviSelect: DviSelectModeEnum;
  CabinetCorrectLocationSize?: CabinetCorrectLocationSize;
}
