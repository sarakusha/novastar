import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetSoftSpacePull(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      data: number[] | Buffer,
    ): Promise<void>;
    trySetSoftSpacePull(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      data: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetSoftSpacePull<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  data: number[] | Buffer,
): Request<Broadcast> {
  const req = new Request(data, bBroadcast, 'SetSoftSpacePull');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMapping.Scanner_LowPayValueAddr;
  return req;
}
Session.prototype.SetSoftSpacePull = async function SetSoftSpacePull(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  data: number[] | Buffer,
): Promise<void> {
  const req = createSetSoftSpacePull(addr, portAddr, scanBoardAddr, bBroadcast, data);
  await this.connection.send(req);
};
Session.prototype.trySetSoftSpacePull = async function trySetSoftSpacePull(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  data: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetSoftSpacePull(addr, portAddr, scanBoardAddr, false, data);
  return (await this.connection.trySend(req))?.ack ?? null;
};
