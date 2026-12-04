import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    FuncCard_SaveToHWOutDevice_1(
      addr: number,
      portAddr: number,
      funcCardAddr: number,
      bBroadcast: boolean,
    ): Promise<void>;
    tryFuncCard_SaveToHWOutDevice_1(
      addr: number,
      portAddr: number,
      funcCardAddr: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createFuncCard_SaveToHWOutDevice_1<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  funcCardAddr: number,
  bBroadcast: Broadcast,
): Request<Broadcast> {
  const req = new Request(Buffer.alloc(1), bBroadcast, 'FuncCard_SaveToHWOutDevice_1');
  req.destination = addr;
  req.deviceType = 2;
  req.port = portAddr;
  req.rcvIndex = funcCardAddr;
  req.address = AddressMapping.FuncCard_SaveToHWOutDeviceAddr;
  return req;
}
Session.prototype.FuncCard_SaveToHWOutDevice_1 = async function FuncCard_SaveToHWOutDevice_1(
  this: Session,
  addr: number,
  portAddr: number,
  funcCardAddr: number,
  bBroadcast: boolean,
): Promise<void> {
  const req = createFuncCard_SaveToHWOutDevice_1(addr, portAddr, funcCardAddr, bBroadcast);
  await this.connection.send(req);
};
Session.prototype.tryFuncCard_SaveToHWOutDevice_1 = async function tryFuncCard_SaveToHWOutDevice_1(
  this: Session,
  addr: number,
  portAddr: number,
  funcCardAddr: number,
): Promise<ErrorType | null> {
  const req = createFuncCard_SaveToHWOutDevice_1(addr, portAddr, funcCardAddr, false);
  return (await this.connection.trySend(req))?.ack ?? null;
};
