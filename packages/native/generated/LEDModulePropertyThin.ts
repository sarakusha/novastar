import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipType, ChipTypeEnum } from './ChipType'; // import
import { DataDirectionType, DataDirectionTypeEnum } from './DataDirectionType'; // import
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { IrregularDataGroupDriverChipNumPair } from './IrregularDataGroupDriverChipNumPair'; // import
import { OEPolarityType, OEPolarityTypeEnum } from './OEPolarityType'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ScreenDriveType, ScreenDriveTypeEnum } from './ScreenDriveType'; // import
/**
 * Codec for interface {@link LEDModulePropertyThin}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:38105
 */
export const LEDModulePropertyThin = t.intersection(
  [
    t.type({
      ModuleVersion: common.string_20, // #38110
      ModulePixelCols: common.Int32_16, // #38112
      ModulePixelRows: common.Int32_8, // #38114
      ScanType: common.withDefault(ScanType, 'Scan_2'), // #38124
      OEPolarity: common.withDefault(OEPolarityType, 'LowEnable'), // #38126
      DecType: common.withDefault(DecodeType, 'Decode138'), // #38130
      DataGroup: common.UInt8_2, // #38142
      TotalPointInTable: common.Int32_128, // #38154
      SerialColorNum: common.UInt8_3, // #38156
      SerialDotsNumPerColor: common.UInt8_1, // #38160
      ChipMinLawRepeatNumber: common.Int32_1, // #38172
      DataGroupDriverChipNumPairArray: common.XMLArray(
        IrregularDataGroupDriverChipNumPair,
        'IrregularDataGroupDriverChipNumPair',
      ), // #38174
      DriverChipType: common.withDefault(ChipType, 'Chip_MBI5036'),
    }),
    t.partial({
      Name: t.string, // #38128
      DataDirectType: DataDirectionType, // #38132
      DataGroupSequence: common.buffer_MAX_MODULEDATAGROUP, // #38134
      ScanABCDCode: common.buffer_MAX_SCAN, // #38136
      NewScanABCDCode: common.buffer_MAX_SCAN_NEW, // #38138
      ScanABCDCodeSpecila: common.buffer_MAX_SCANSPECIAL, // #38140
      RGBCode: common.buffer_COLOR_COUNT, // #38144
      PointTableData: common.buffer_256, // #38146
      RowsCtrlByDataGroup: common.buffer_MAX_MODULEDATAGROUP, // #38148
      ScreenDriveType, // #38150
      LineBias: common.Int32, // #38152
      StartPositionOfDataGroup: common.buffer_MAX_MODULEDATAGROUP, // #38158
      SerialRGBCode: common.buffer_COLOR_COUNT, // #38162
      ChannelEnableData: common.buffer_2, // #38164
      ChannelData: common.buffer_2, // #38166
      ChipNumber: common.UInt8, // #38168
      IsIrregular: common.UInt8, // #38170
      IrregularPointInfo: t.string, // #38176
      DriverChipTypeExtend: common.UInt8, // #38197
      DriverTypePro: common.UInt8, // #38218
      DecodeTypePro: common.UInt8,
    }),
  ],
  'LEDModulePropertyThin',
);
export interface LEDModulePropertyThin extends t.TypeOf<typeof LEDModulePropertyThin> {
  ScanType: ScanTypeEnum;
  OEPolarity: OEPolarityTypeEnum;
  DecType: DecodeTypeEnum;
  DataDirectType?: DataDirectionTypeEnum;
  ScreenDriveType?: ScreenDriveTypeEnum;
  DriverChipType: ChipTypeEnum;
}
