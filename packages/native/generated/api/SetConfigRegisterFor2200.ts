import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetConfigRegisterFor2200(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      data: number[] | Buffer,
    ): Promise<void>;
    trySetConfigRegisterFor2200(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      data: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetConfigRegisterFor2200<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  data: number[] | Buffer,
): Request<Broadcast> {
  const req = new Request(data, bBroadcast, 'SetConfigRegisterFor2200');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMapping.WriteConfigRegisterAddrFor2200;
  return req;
}
Session.prototype.SetConfigRegisterFor2200 = async function SetConfigRegisterFor2200(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  data: number[] | Buffer,
): Promise<void> {
  const req = createSetConfigRegisterFor2200(addr, portAddr, scanBoardAddr, bBroadcast, data);
  await this.connection.send(req);
};
Session.prototype.trySetConfigRegisterFor2200 = async function trySetConfigRegisterFor2200(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  data: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetConfigRegisterFor2200(addr, portAddr, scanBoardAddr, false, data);
  return (await this.connection.trySend(req))?.ack ?? null;
};
