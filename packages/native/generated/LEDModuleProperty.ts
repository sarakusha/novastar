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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:37644
 */
export const LEDModuleProperty = t.intersection(
  [
    t.type({
      ModuleVersion: common.string_20, // #37649
      ModulePixelCols: common.Int32_16, // #37651
      ModulePixelRows: common.Int32_8, // #37653
      ScanType: common.withDefault(ScanType, 'Scan_2'), // #37663
      OEPolarity: common.withDefault(OEPolarityType, 'LowEnable'), // #37665
      DecType: common.withDefault(DecodeType, 'Decode138'), // #37669
      DataGroup: common.UInt8_2, // #37681
      TotalPointInTable: common.Int32_128, // #37693
      SerialColorNum: common.UInt8_3, // #37695
      SerialDotsNumPerColor: common.UInt8_1, // #37699
      ChipMinLawRepeatNumber: common.Int32_1, // #37709
      IrregularPointInfoArray: common.XMLArray(IrregularPointInfo, 'IrregularPointInfo'), // #37711
      DataGroupDriverChipNumPairArray: common.XMLArray(
        IrregularDataGroupDriverChipNumPair,
        'IrregularDataGroupDriverChipNumPair',
      ), // #37715
      DriverChipType: common.withDefault(ChipType, 'Chip_MBI5036'),
    }),
    t.partial({
      Name: t.string, // #37667
      DataDirectType: DataDirectionType, // #37671
      DataGroupSequence: common.buffer_MAX_MODULEDATAGROUP, // #37673
      ScanABCDCode: common.buffer_MAX_SCAN, // #37675
      NewScanABCDCode: common.buffer_MAX_SCAN_NEW, // #37677
      ScanABCDCodeSpecila: common.buffer_MAX_SCANSPECIAL, // #37679
      RGBCode: common.buffer_COLOR_COUNT, // #37683
      PointTableData: common.buffer_256, // #37685
      RowsCtrlByDataGroup: common.buffer_MAX_MODULEDATAGROUP, // #37687
      ScreenDriveType, // #37689
      LineBias: common.Int32, // #37691
      StartPositionOfDataGroup: common.buffer_MAX_MODULEDATAGROUP, // #37697
      SerialRGBCode: common.buffer_COLOR_COUNT, // #37701
      ChannelEnableData: common.buffer_2, // #37703
      ChannelData: common.buffer_2, // #37705
      ChipNumber: common.UInt8, // #37707
      IsIrregular: common.UInt8, // #37713
      IrregularPointInfo: t.string, // #37717
      DriverChipTypeExtend: common.UInt8, // #37738
      DriverTypePro: common.UInt8, // #37759
      DecodeTypePro: common.UInt8,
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
