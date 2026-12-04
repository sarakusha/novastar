import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetClearViewInfo(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      info: {
        Enable: boolean;
        MasterValue: number;
        SlaveValue: number;
      },
    ): Promise<void>;
    trySetClearViewInfo(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      info: {
        Enable: boolean;
        MasterValue: number;
        SlaveValue: number;
      },
    ): Promise<ErrorType | null>;
  }
}
export default function createSetClearViewInfo<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  info: {
    Enable: boolean;
    MasterValue: number;
    SlaveValue: number;
  },
): Request<Broadcast> {
  let num: number = (AddressMapping.ScannerClearViewAddr >>> 16) & 65535;
  let num2: number = AddressMapping.ScannerClearViewAddr & 65535;
  let array: Buffer | null = Buffer.alloc(AddressMapping.ScannerClearViewOccupancy);
  if (info.Enable) {
    array.writeUInt8(5 & 255, 0);
  } else {
    array.writeUInt8(0 & 255, 0);
  }
  array.writeUInt8(info.MasterValue & 255 & 255, 1);
  array.writeUInt8(Math.abs(info.SlaveValue) & 255 & 255, 2);
  if (info.SlaveValue < 0) {
    array.writeUInt8((setterPayload.at(array, 2) | 128) & 255 & 255, 2);
  }
  const req = new Request(array, bBroadcast, 'SetClearViewInfo');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetClearViewInfo = async function SetClearViewInfo(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  info: {
    Enable: boolean;
    MasterValue: number;
    SlaveValue: number;
  },
): Promise<void> {
  const req = createSetClearViewInfo(addr, portAddr, scanBoardAddr, bBroadcast, info);
  await this.connection.send(req);
};
Session.prototype.trySetClearViewInfo = async function trySetClearViewInfo(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  info: {
    Enable: boolean;
    MasterValue: number;
    SlaveValue: number;
  },
): Promise<ErrorType | null> {
  const req = createSetClearViewInfo(addr, portAddr, scanBoardAddr, false, info);
  return (await this.connection.trySend(req))?.ack ?? null;
};
