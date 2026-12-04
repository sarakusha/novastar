import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    FuncCard_SaveToHWOutDevice(addr: number, bBroadcast: boolean): Promise<void>;
    tryFuncCard_SaveToHWOutDevice(addr: number): Promise<ErrorType | null>;
  }
}
export default function createFuncCard_SaveToHWOutDevice<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
): Request<Broadcast> {
  const req = new Request(Buffer.alloc(1), bBroadcast, 'FuncCard_SaveToHWOutDevice');
  req.destination = addr;
  req.address = AddressMapping.FuncCard_SaveToHWOutDeviceAddr;
  return req;
}
Session.prototype.FuncCard_SaveToHWOutDevice = async function FuncCard_SaveToHWOutDevice(
  this: Session,
  addr: number,
  bBroadcast: boolean,
): Promise<void> {
  const req = createFuncCard_SaveToHWOutDevice(addr, bBroadcast);
  await this.connection.send(req);
};
Session.prototype.tryFuncCard_SaveToHWOutDevice = async function tryFuncCard_SaveToHWOutDevice(
  this: Session,
  addr: number,
): Promise<ErrorType | null> {
  const req = createFuncCard_SaveToHWOutDevice(addr, false);
  return (await this.connection.trySend(req))?.ack ?? null;
};
