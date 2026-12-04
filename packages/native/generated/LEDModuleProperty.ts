import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipType, ChipTypeEnum } from './ChipType'; // import
import { DataDirectionType, DataDirectionTypeEnum } from './DataDirectionType'; // import
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { IrregularDataGroupDriverChipNumPair } from './IrregularDataGroupDriverChipNumPair'; // import
import { IrregularPointInfo } from './IrregularPointInfo'; // import
import { OEPolarityType, OEPolarityTypeEnum } from './OEPolarityType'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ScreenDriveType, ScreenDriveTypeEnum } from './ScreenDriveType'; // import
/**
 * Codec for interface {@link LEDModuleProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:39871
 */
export const LEDModuleProperty = t.intersection(
  [
    t.type({
      ModuleVersion: common.string_20, // #39874
      ModulePixelCols: common.Int32_16, // #39876
      ModulePixelRows: common.Int32_8, // #39878
      ScanType: common.withDefault(ScanType, 'Scan_2'), // #39888
      OEPolarity: common.withDefault(OEPolarityType, 'LowEnable'), // #39890
      DecType: common.withDefault(DecodeType, 'Decode138'), // #39894
      DataGroup: common.UInt8_2, // #39906
      TotalPointInTable: common.Int32_128, // #39918
      SerialColorNum: common.UInt8_3, // #39920
      SerialDotsNumPerColor: common.UInt8_1, // #39924
      ChipMinLawRepeatNumber: common.Int32_1, // #39934
      IrregularPointInfoArray: common.XMLArray(IrregularPointInfo, 'IrregularPointInfo'), // #39936
      DataGroupDriverChipNumPairArray: common.XMLArray(
        IrregularDataGroupDriverChipNumPair,
        'IrregularDataGroupDriverChipNumPair',
      ), // #39940
      DriverChipType: common.withDefault(ChipType, 'Chip_MBI5036'), // #40005
      MainVersion: common.UInt8_1,
    }),
    t.partial({
      Name: t.string, // #39892
      DataDirectType: DataDirectionType, // #39896
      DataGroupSequence: common.buffer_MAX_MODULEDATAGROUP, // #39898
      ScanABCDCode: common.buffer_MAX_SCAN, // #39900
      NewScanABCDCode: common.buffer_MAX_SCAN_NEW, // #39902
      ScanABCDCodeSpecila: common.buffer_MAX_SCANSPECIAL, // #39904
      RGBCode: common.buffer_COLOR_COUNT, // #39908
      PointTableData: common.buffer_256, // #39910
      RowsCtrlByDataGroup: common.buffer_MAX_MODULEDATAGROUP, // #39912
      ScreenDriveType, // #39914
      LineBias: common.Int32, // #39916
      StartPositionOfDataGroup: common.buffer_MAX_MODULEDATAGROUP, // #39922
      SerialRGBCode: common.buffer_COLOR_COUNT, // #39926
      ChannelEnableData: common.buffer_2, // #39928
      ChannelData: common.buffer_2, // #39930
      ChipNumber: common.UInt8, // #39932
      IsIrregular: common.UInt8, // #39938
      IrregularPointInfo: t.string, // #39942
      DriverChipTypeExtend: common.UInt8, // #39963
      DriverTypePro: common.UInt8, // #39984
      DecodeTypePro: common.UInt8, // #40026
      BVersion: common.UInt8, // #40028
      CVersion: common.UInt8,
    }),
  ],
  'LEDModuleProperty',
);
export interface LEDModuleProperty extends t.TypeOf<typeof LEDModuleProperty> {
  ScanType: ScanTypeEnum;
  OEPolarity: OEPolarityTypeEnum;
  DecType: DecodeTypeEnum;
  DataDirectType?: DataDirectionTypeEnum;
  ScreenDriveType?: ScreenDriveTypeEnum;
  DriverChipType: ChipTypeEnum;
}
