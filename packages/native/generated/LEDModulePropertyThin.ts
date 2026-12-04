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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:40341
 */
export const LEDModulePropertyThin = t.intersection(
  [
    t.type({
      ModuleVersion: common.string_20, // #40344
      ModulePixelCols: common.Int32_16, // #40346
      ModulePixelRows: common.Int32_8, // #40348
      ScanType: common.withDefault(ScanType, 'Scan_2'), // #40358
      OEPolarity: common.withDefault(OEPolarityType, 'LowEnable'), // #40360
      DecType: common.withDefault(DecodeType, 'Decode138'), // #40364
      DataGroup: common.UInt8_2, // #40376
      TotalPointInTable: common.Int32_128, // #40388
      SerialColorNum: common.UInt8_3, // #40390
      SerialDotsNumPerColor: common.UInt8_1, // #40394
      ChipMinLawRepeatNumber: common.Int32_1, // #40406
      DataGroupDriverChipNumPairArray: common.XMLArray(
        IrregularDataGroupDriverChipNumPair,
        'IrregularDataGroupDriverChipNumPair',
      ), // #40408
      DriverChipType: common.withDefault(ChipType, 'Chip_MBI5036'),
    }),
    t.partial({
      Name: t.string, // #40362
      DataDirectType: DataDirectionType, // #40366
      DataGroupSequence: common.buffer_MAX_MODULEDATAGROUP, // #40368
      ScanABCDCode: common.buffer_MAX_SCAN, // #40370
      NewScanABCDCode: common.buffer_MAX_SCAN_NEW, // #40372
      ScanABCDCodeSpecila: common.buffer_MAX_SCANSPECIAL, // #40374
      RGBCode: common.buffer_COLOR_COUNT, // #40378
      PointTableData: common.buffer_256, // #40380
      RowsCtrlByDataGroup: common.buffer_MAX_MODULEDATAGROUP, // #40382
      ScreenDriveType, // #40384
      LineBias: common.Int32, // #40386
      StartPositionOfDataGroup: common.buffer_MAX_MODULEDATAGROUP, // #40392
      SerialRGBCode: common.buffer_COLOR_COUNT, // #40396
      ChannelEnableData: common.buffer_2, // #40398
      ChannelData: common.buffer_2, // #40400
      ChipNumber: common.UInt8, // #40402
      IsIrregular: common.UInt8, // #40404
      IrregularPointInfo: t.string, // #40410
      DriverChipTypeExtend: common.UInt8, // #40431
      DriverTypePro: common.UInt8, // #40452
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
