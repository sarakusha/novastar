import * as t from 'io-ts';
import * as common from '../lib/common';
import { CabinetInDevice } from './CabinetInDevice'; // import
import { DviSelectMode, DviSelectModeEnum } from './DviSelectMode'; // import
import { LEDDisplyType, LEDDisplyTypeEnum } from './LEDDisplyType'; // import
import { OnePortLoadInfo } from './OnePortLoadInfo'; // import
import { VirtualModeType, VirtualModeTypeEnum } from './VirtualModeType'; // import
/**
 * Codec for interface {@link ScreenDataInSoftSpace}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.CommonInfoAccessor.decompiled.cs:1180
 */
export const ScreenDataInSoftSpace = t.intersection(
  [
    t.type({
      UUID: common.string_empty, // #1215
      ScrType: common.withDefault(LEDDisplyType, 'SimpleSingleType'), // #1227
      DviSelect: common.withDefault(DviSelectMode, 'DVI'), // #1239
      VirMode: common.withDefault(VirtualModeType, 'Disable'), // #1251
      ScrX: common.Int32_0, // #1263
      ScrY: common.Int32_0, // #1275
      CabinetCol: common.UInt16_0, // #1287
      CabinetRow: common.UInt16_0, // #1299
      PortCols: common.UInt8_0, // #1311
      PortRows: common.UInt8_0, // #1323
      DeviceID: common.UInt8_0, // #1335
      CabinetWidth: common.UInt16_0, // #1347
      CabinetHeight: common.UInt16_0, // #1359
      OnePortLoadInfo: common.XMLArray(OnePortLoadInfo, 'OnePortLoadInfo'), // #1371
      CabinetInDevice: common.XMLArray(CabinetInDevice, 'CabinetInDevice'), // #1383
      ScreenIndex: common.Int32_0,
    }),
    t.partial({
      DVIlist: t.record(common.Int32, common.PointFromString),
    }),
  ],
  'ScreenDataInSoftSpace',
);
export interface ScreenDataInSoftSpace extends t.TypeOf<typeof ScreenDataInSoftSpace> {
  ScrType: LEDDisplyTypeEnum;
  DviSelect: DviSelectModeEnum;
  VirMode: VirtualModeTypeEnum;
}
