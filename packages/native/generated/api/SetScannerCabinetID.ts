import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetScannerCabinetID(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      scannerIDInfo: {
        IsValid: boolean;
        ScannerGUID: string;
        UserModeID: string;
      },
    ): Promise<void>;
    trySetScannerCabinetID(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      scannerIDInfo: {
        IsValid: boolean;
        ScannerGUID: string;
        UserModeID: string;
      },
    ): Promise<ErrorType | null>;
  }
}
export default function createSetScannerCabinetID<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  scannerIDInfo: {
    IsValid: boolean;
    ScannerGUID: string;
    UserModeID: string;
  },
): Request<Broadcast> {
  let num: number = (AddressMapping.ScannerCabinetIDAddr >>> 16) & 65535;
  let num2: number = AddressMapping.ScannerCabinetIDAddr & 65535;
  let array: Buffer | null = Buffer.alloc(AddressMapping.ScannerCabinetIDOccupancy);
  if (scannerIDInfo.IsValid) {
    array.writeUInt8(5 & 255, 0);
  } else {
    array.writeUInt8(0 & 255, 0);
  }
  let array2: Buffer | null = setterPayload.guidBytes(scannerIDInfo.ScannerGUID);
  let num3: number = (array2.length + 1) | 0;
  let bytes: Buffer | null = Buffer.from(scannerIDInfo.UserModeID.toWellFormed(), 'utf16le');
  let length: number = Math.min(
    bytes.length,
    (AddressMapping.ScannerCabinetIDOccupancy - num3) | 0,
  );
  setterPayload.copy(array2, 0, array, 1, array2.length);
  setterPayload.copy(bytes, 0, array, num3, length);
  const req = new Request(array, bBroadcast, 'SetScannerCabinetID');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetScannerCabinetID = async function SetScannerCabinetID(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  scannerIDInfo: {
    IsValid: boolean;
    ScannerGUID: string;
    UserModeID: string;
  },
): Promise<void> {
  const req = createSetScannerCabinetID(addr, portAddr, scanBoardAddr, bBroadcast, scannerIDInfo);
  await this.connection.send(req);
};
Session.prototype.trySetScannerCabinetID = async function trySetScannerCabinetID(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  scannerIDInfo: {
    IsValid: boolean;
    ScannerGUID: string;
    UserModeID: string;
  },
): Promise<ErrorType | null> {
  const req = createSetScannerCabinetID(addr, portAddr, scanBoardAddr, false, scannerIDInfo);
  return (await this.connection.trySend(req))?.ack ?? null;
};
