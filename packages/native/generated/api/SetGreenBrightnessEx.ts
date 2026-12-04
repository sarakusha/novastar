import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetGreenBrightnessEx(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      greenBrightnessEx: number,
    ): Promise<void>;
    trySetGreenBrightnessEx(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      greenBrightnessEx: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetGreenBrightnessEx<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  greenBrightnessEx: number,
): Request<Broadcast> {
  const req = new Request([greenBrightnessEx], bBroadcast, 'SetGreenBrightnessEx');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMapping.GreenBrightnessExAddr;
  return req;
}
Session.prototype.SetGreenBrightnessEx = async function SetGreenBrightnessEx(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  greenBrightnessEx: number,
): Promise<void> {
  const req = createSetGreenBrightnessEx(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    greenBrightnessEx,
  );
  await this.connection.send(req);
};
Session.prototype.trySetGreenBrightnessEx = async function trySetGreenBrightnessEx(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  greenBrightnessEx: number,
): Promise<ErrorType | null> {
  const req = createSetGreenBrightnessEx(addr, portAddr, scanBoardAddr, false, greenBrightnessEx);
  return (await this.connection.trySend(req))?.ack ?? null;
};
