import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetRedBrightnessEx(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      redBrightnessEx: number,
    ): Promise<void>;
    trySetRedBrightnessEx(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      redBrightnessEx: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetRedBrightnessEx<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  redBrightnessEx: number,
): Request<Broadcast> {
  const req = new Request([redBrightnessEx], bBroadcast, 'SetRedBrightnessEx');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMapping.RedBrightnessExAddr;
  return req;
}
Session.prototype.SetRedBrightnessEx = async function SetRedBrightnessEx(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  redBrightnessEx: number,
): Promise<void> {
  const req = createSetRedBrightnessEx(addr, portAddr, scanBoardAddr, bBroadcast, redBrightnessEx);
  await this.connection.send(req);
};
Session.prototype.trySetRedBrightnessEx = async function trySetRedBrightnessEx(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  redBrightnessEx: number,
): Promise<ErrorType | null> {
  const req = createSetRedBrightnessEx(addr, portAddr, scanBoardAddr, false, redBrightnessEx);
  return (await this.connection.trySend(req))?.ack ?? null;
};
