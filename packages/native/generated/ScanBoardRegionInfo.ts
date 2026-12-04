import * as t from 'io-ts';
import * as common from '../lib/common';
import { CabinetCorrectLocationSize } from './CabinetCorrectLocationSize'; // import
import { DviSelectMode, DviSelectModeEnum } from './DviSelectMode'; // import
import { ScanBoardProperty } from './ScanBoardProperty'; // import
/**
 * Codec for interface {@link ScanBoardRegionInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:68229
 */
export const ScanBoardRegionInfo = t.intersection(
  [
    t.type({
      CoordinateForCabinetJsonStr: common.string_empty, // #68272
      ScreenPointList: common.XMLArray(common.PointFromString, 'Point'), // #68278
      DviSelect: common.withDefault(DviSelectMode, 'DVI'), // #68302
      DVIIndex: common.UInt8_255, // #68350
      Width: common.UInt16_32, // #68362
      Height: common.UInt16_32, // #68450
      TagInfoColor: common.withDefault(t.string, 'Red'),
    }),
    t.partial({
      XInPort: common.UInt16, // #68236
      YInPort: common.UInt16, // #68238
      ScanBoardProperty, // #68274
      RcfgxName: t.string, // #68276
      SenderIndex: common.UInt8, // #68290
      PortIndex: common.UInt8, // #68314
      ConnectIndex: common.UInt16, // #68326
      X: common.UInt16, // #68338
      Y: common.UInt16, // #68374
      IsHasMrvID: common.Bool, // #68386
      MrvID: t.string, // #68398
      FreeRoutConnect: common.UInt16, // #68410
      MrvIDObject: t.UnknownRecord, // #68422
      CabinetCorrectLocationSize, // #68434
      RowIndexInScreen: common.Int32, // #68446
      ColIndexInScreen: common.Int32, // #68448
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
