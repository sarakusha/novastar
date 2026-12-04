// cspell:words Topo
import { CabinetInDevice } from '@novastar/native/CabinetInDevice';
import { LEDDisplyTypeEnum } from '@novastar/native/LEDDisplyType';
import { ScreenDataInSoftSpace } from '@novastar/native/ScreenDataInSoftSpace';
import { makeStruct } from '@novastar/native/common';
import * as t from 'io-ts';

const point = t.type({ X: t.Int, Y: t.Int });
const cabinet = t.type({
  OutputID: t.Int,
  ConnectID: t.Int,
  Position: t.intersection([
    point,
    t.partial({ RowIndexInScreen: t.Int, ColIndexInScreen: t.Int }),
  ]),
  Size: t.type({ Width: t.Int, Height: t.Int }),
});
const screens = t.array(
  t.type({
    ScreenID: t.string,
    ScreenIndex: t.Int,
    Canvases: t.array(t.type({ TopoStartPosition: point, Cabinets: t.array(cabinet) })),
  }),
);

/** Nova.LCT.GigabitSystem.LEDConfigAccessor.dll, JsonScreenDataInSoftSpaceList.ConvertIrScreenToLCT. */
export function decodeCabs(data: Buffer): ScreenDataInSoftSpace[] {
  const value: unknown = JSON.parse(data.toString('utf8'));
  if (!screens.is(value) || !value.length) throw new TypeError('Invalid CABS screen list');
  return value.map(({ ScreenID, ScreenIndex, Canvases }) => {
    if (!ScreenID || ScreenIndex < 0 || ScreenIndex > 255 || Canvases.length !== 1)
      throw new TypeError('Invalid CABS screen or canvas');
    const [{ Cabinets, TopoStartPosition }] = Canvases;
    return makeStruct(ScreenDataInSoftSpace, {
      UUID: ScreenID,
      ScreenIndex,
      DeviceID: ScreenIndex,
      ScrType: LEDDisplyTypeEnum.ComplexType,
      ScrX: TopoStartPosition.X,
      ScrY: TopoStartPosition.Y,
      CabinetInDevice: Cabinets.map(({ OutputID, ConnectID, Position, Size }) => {
        if (
          OutputID < 0 ||
          OutputID >= 255 ||
          ConnectID < 0 ||
          ConnectID >= 65535 ||
          Size.Width <= 0 ||
          Size.Height <= 0
        )
          throw new TypeError('Invalid CABS cabinet');
        return makeStruct(CabinetInDevice, {
          DevID: ScreenIndex,
          NetPort: OutputID,
          ConnectID,
          XPos: Position.X,
          YPos: Position.Y,
          Width: Size.Width,
          Height: Size.Height,
          GroupID: 0,
          DviIndex: 0,
          RowIndexInScreen: Position.RowIndexInScreen ?? 0,
          ColIndexInScreen: Position.ColIndexInScreen ?? 0,
        });
      }),
    });
  });
}
