import { ComplexLEDDisplayInfo } from '@novastar/native/ComplexLEDDisplayInfo';
import { LEDDisplyTypeEnum } from '@novastar/native/LEDDisplyType';
import { ScanBoardRegionInfo } from '@novastar/native/ScanBoardRegionInfo';
import { ScreenDataInSoftSpace } from '@novastar/native/ScreenDataInSoftSpace';
import { SimpleLEDDisplayInfo } from '@novastar/native/SimpleLEDDisplayInfo';
import { StandardLEDDisplayInfo } from '@novastar/native/StandardLEDDisplayInfo';
import { makeStruct } from '@novastar/native/common';

import { LEDDisplayInfo } from './common';

// NewScreenDataConvertor.ConvertFromSoftSpaceToEditZone indexes the standard grid by row and column.
function standardRegions(screen: ScreenDataInSoftSpace): ScanBoardRegionInfo[] {
  const size = screen.CabinetCol * screen.CabinetRow;
  if (size > 1_000_000 || size < screen.CabinetInDevice.length)
    throw new RangeError('Invalid cabinet grid size');
  const grid = new Array<ScanBoardRegionInfo>(size);
  for (const [index, cab] of screen.CabinetInDevice.entries()) {
    const row = cab.RowIndexInScreen ?? Math.floor(index / screen.CabinetCol);
    const col = cab.ColIndexInScreen ?? index % screen.CabinetCol;
    const pos = row * screen.CabinetCol + col;
    if (
      !Number.isInteger(row) ||
      row < 0 ||
      row >= screen.CabinetRow ||
      !Number.isInteger(col) ||
      col < 0 ||
      col >= screen.CabinetCol ||
      grid[pos]
    )
      throw new TypeError('Invalid or duplicate standard cabinet grid position');
    grid[pos] = makeStruct(ScanBoardRegionInfo, {
      SenderIndex: cab.DevID,
      PortIndex: cab.NetPort,
      ConnectIndex: cab.ConnectID,
      X: cab.XPos,
      Y: cab.YPos,
      Width: cab.Width,
      Height: cab.Height,
      RowIndexInScreen: row,
      ColIndexInScreen: col,
      DVIIndex: cab.DviIndex,
    });
  }
  return Array.from(
    { length: size },
    (_, i) =>
      grid[i] ??
      makeStruct(ScanBoardRegionInfo, {
        SenderIndex: 0,
        PortIndex: 0,
        ConnectIndex: 0,
        Width: 0,
        Height: 0,
        RowIndexInScreen: Math.floor(i / screen.CabinetCol),
        ColIndexInScreen: i % screen.CabinetCol,
      }),
  );
}

export default function convertScreenDataInSoftSpaceToLEDDisplayInfo(
  scr: ScreenDataInSoftSpace,
): LEDDisplayInfo {
  switch (scr.ScrType) {
    case LEDDisplyTypeEnum.SimpleSingleType:
      return makeStruct(SimpleLEDDisplayInfo, {
        UUID: scr.UUID,
        Type: LEDDisplyTypeEnum.SimpleSingleType,
        VirtualMode: scr.VirMode,
        X: scr.ScrX,
        Y: scr.ScrY,
        SenderIndex: scr.DeviceID,
        PixelColsInScanBd: scr.CabinetWidth,
        PixelRowsInScanBd: scr.CabinetHeight,
        ScanBdCols: scr.CabinetCol,
        ScanBdRows: scr.CabinetRow,
        PortCols: scr.PortCols,
        PortRows: scr.PortRows,
        PortScanBdInfoList: scr.OnePortLoadInfo?.map((info) => ({
          ConnectType: info.LineType,
          PortIndex: info.Port,
          ScanBdBegColNo: info.StartCabCol,
          ScanBdBegRowNo: info.StartCabRow,
          ScanBdEndColNo: info.EndCabCol,
          ScanBdEndRowNo: info.EndCabRow,
        })),
      });
    case LEDDisplyTypeEnum.StandardType:
      return makeStruct(StandardLEDDisplayInfo, {
        UUID: scr.UUID,
        Type: LEDDisplyTypeEnum.StandardType,
        VirtualMode: scr.VirMode,
        X: scr.ScrX,
        Y: scr.ScrY,
        DVIOffest: scr.DVIlist,
        ScanBoardCols: scr.CabinetCol,
        ScanBoardRows: scr.CabinetRow,
        ScannerRegionList: standardRegions(scr),
      });
    case LEDDisplyTypeEnum.ComplexType:
      return makeStruct(ComplexLEDDisplayInfo, {
        UUID: scr.UUID,
        Type: LEDDisplyTypeEnum.ComplexType,
        VirtualMode: scr.VirMode,
        DVIOffest: scr.DVIlist,
        ScanBoardRegionInfoList: scr.CabinetInDevice?.map(
          (cab) =>
            ({
              SenderIndex: cab.DevID,
              PortIndex: cab.NetPort,
              ConnectIndex: cab.ConnectID,
              X: cab.XPos,
              Y: cab.YPos,
              Width: cab.Width,
              Height: cab.Height,
              DVIIndex: cab.DviIndex,
            }) as ScanBoardRegionInfo,
        ),
      });
    default:
      throw new TypeError(`Unknown screen type: ${JSON.stringify(scr.ScrType)}`);
  }
}
