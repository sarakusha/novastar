import { randomUUID } from 'node:crypto';

import { CabinetInDevice } from '@novastar/native/CabinetInDevice';
import { DviSelectModeEnum } from '@novastar/native/DviSelectMode';
import { LEDDisplyTypeEnum } from '@novastar/native/LEDDisplyType';
import { OnePortLoadInfo } from '@novastar/native/OnePortLoadInfo';
import { ScreenDataInSoftSpace } from '@novastar/native/ScreenDataInSoftSpace';
import { makeStruct } from '@novastar/native/common';

import { isComplexScreen, isSimpleScreen, isStandardScreen, LEDDisplayInfo } from './common';

/**
 * Nova.LCT.GigabitSystem.CommonInfoAccessor.dll
 * Nova.LCT.GigabitSystem.CommonInfoAccessor::NewScreenDataConvertor::ConvertFromEditZoneToSoftSpace
 * @param scr
 * @param index
 */
export default function convertLEDDisplayInfoToScreenDataInSoftSpace(
  scr: LEDDisplayInfo,
  index: number,
): ScreenDataInSoftSpace {
  const UUID = scr.UUID || randomUUID();
  if (isSimpleScreen(scr)) {
    return makeStruct(ScreenDataInSoftSpace, {
      UUID,
      ScreenIndex: index,
      VirMode: scr.VirtualMode,
      ScrType: LEDDisplyTypeEnum.SimpleSingleType,
      ScrX: scr.X,
      ScrY: scr.Y,
      DeviceID: scr.SenderIndex,
      PortCols: scr.PortCols,
      PortRows: scr.PortRows,
      CabinetCol: scr.ScanBdCols,
      CabinetRow: scr.ScanBdRows,
      CabinetWidth: scr.PixelColsInScanBd,
      CabinetHeight: scr.PixelRowsInScanBd,
      OnePortLoadInfo: scr.PortScanBdInfoList?.map((port) =>
        makeStruct(OnePortLoadInfo, {
          LineType: port.ConnectType,
          Port: port.PortIndex,
          StartCabCol: port.ScanBdBegColNo,
          StartCabRow: port.ScanBdBegRowNo,
          EndCabCol: port.ScanBdEndColNo,
          EndCabRow: port.ScanBdEndRowNo,
        }),
      ),
    });
  }
  if (isStandardScreen(scr)) {
    if (
      (scr.ScanBoardRows ?? 0) * (scr.ScanBoardCols ?? 0) !==
      (scr.ScannerRegionList?.length ?? 0)
    )
      throw new TypeError('Invalid ScannerRegionList length');
    const [first] = scr.ScannerRegionList ?? [];
    return makeStruct(ScreenDataInSoftSpace, {
      UUID,
      ScreenIndex: index,
      ScrType: LEDDisplyTypeEnum.StandardType,
      VirMode: scr.VirtualMode,
      ScrX: scr.X,
      ScrY: scr.Y,
      CabinetCol: scr.ScanBoardCols,
      CabinetRow: scr.ScanBoardRows,
      DVIlist: scr.DVIOffest,
      DviSelect: first?.DviSelect ?? DviSelectModeEnum.DVI,
      CabinetInDevice: scr.ScannerRegionList?.map((region, i) =>
        makeStruct(CabinetInDevice, {
          DevID: region.SenderIndex,
          NetPort: region.PortIndex,
          ConnectID: region.ConnectIndex,
          XPos: region.X,
          YPos: region.Y,
          Width: region.Width,
          Height: region.Height,
          RowIndexInScreen: region.RowIndexInScreen ?? Math.floor(i / scr.ScanBoardCols),
          ColIndexInScreen: region.ColIndexInScreen ?? i % scr.ScanBoardCols,
          DviIndex: region.DVIIndex,
        }),
      ),
    });
  }
  if (isComplexScreen(scr)) {
    return makeStruct(ScreenDataInSoftSpace, {
      UUID,
      ScreenIndex: index,
      ScrType: LEDDisplyTypeEnum.ComplexType,
      VirMode: scr.VirtualMode,
      DVIlist: scr.DVIOffest,
      CabinetInDevice: scr.ScanBoardRegionInfoList?.map((region) =>
        makeStruct(CabinetInDevice, {
          DevID: region.SenderIndex,
          NetPort: region.PortIndex,
          ConnectID: region.ConnectIndex,
          XPos: region.X,
          YPos: region.Y,
          Width: region.Width,
          Height: region.Height,
          DviIndex: region.DVIIndex,
        }),
      ),
    });
  }
  throw new TypeError('Invalid screen type');
}
