import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetScannerCabinetCorrectLocationSize(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      scannerCabinetCorrectLocationSize: {
        Height: number;
        IsValid: boolean;
        StartCol: number;
        StartRow: number;
        Width: number;
      },
    ): Promise<void>;
    trySetScannerCabinetCorrectLocationSize(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      scannerCabinetCorrectLocationSize: {
        Height: number;
        IsValid: boolean;
        StartCol: number;
        StartRow: number;
        Width: number;
      },
    ): Promise<ErrorType | null>;
  }
}
export default function createSetScannerCabinetCorrectLocationSize<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  scannerCabinetCorrectLocationSize: {
    Height: number;
    IsValid: boolean;
    StartCol: number;
    StartRow: number;
    Width: number;
  },
): Request<Broadcast> {
  let num: number = (AddressMapping.ScannerCabinetCorrectLocationSizeAddr >>> 16) & 65535;
  let num2: number = AddressMapping.ScannerCabinetCorrectLocationSizeAddr & 65535;
  let array: Buffer | null = Buffer.alloc(
    AddressMapping.ScannerCabinetCorrectLocationSizeOccupancy,
  );
  if (scannerCabinetCorrectLocationSize.IsValid) {
    array.writeUInt8(5 & 255, 0);
  } else {
    array.writeUInt8(0 & 255, 0);
  }
  Buffer.alloc(4);
  let bytes: Buffer | null;
  bytes = setterPayload.patchInteger(4, scannerCabinetCorrectLocationSize.StartCol);
  setterPayload.copy(bytes, 0, array, 1, bytes.length);
  bytes = setterPayload.patchInteger(4, scannerCabinetCorrectLocationSize.StartRow);
  setterPayload.copy(bytes, 0, array, (bytes.length + 1) | 0, bytes.length);
  bytes = setterPayload.patchInteger(4, scannerCabinetCorrectLocationSize.Width);
  setterPayload.copy(bytes, 0, array, ((Math.imul(bytes.length, 2) | 0) + 1) | 0, bytes.length);
  bytes = setterPayload.patchInteger(4, scannerCabinetCorrectLocationSize.Height);
  setterPayload.copy(bytes, 0, array, ((Math.imul(bytes.length, 3) | 0) + 1) | 0, bytes.length);
  const req = new Request(array, bBroadcast, 'SetScannerCabinetCorrectLocationSize');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetScannerCabinetCorrectLocationSize =
  async function SetScannerCabinetCorrectLocationSize(
    this: Session,
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    scannerCabinetCorrectLocationSize: {
      Height: number;
      IsValid: boolean;
      StartCol: number;
      StartRow: number;
      Width: number;
    },
  ): Promise<void> {
    const req = createSetScannerCabinetCorrectLocationSize(
      addr,
      portAddr,
      scanBoardAddr,
      bBroadcast,
      scannerCabinetCorrectLocationSize,
    );
    await this.connection.send(req);
  };
Session.prototype.trySetScannerCabinetCorrectLocationSize =
  async function trySetScannerCabinetCorrectLocationSize(
    this: Session,
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    scannerCabinetCorrectLocationSize: {
      Height: number;
      IsValid: boolean;
      StartCol: number;
      StartRow: number;
      Width: number;
    },
  ): Promise<ErrorType | null> {
    const req = createSetScannerCabinetCorrectLocationSize(
      addr,
      portAddr,
      scanBoardAddr,
      false,
      scannerCabinetCorrectLocationSize,
    );
    return (await this.connection.trySend(req))?.ack ?? null;
  };
