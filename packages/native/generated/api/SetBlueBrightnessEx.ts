import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetBlueBrightnessEx(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      blueBrightnessEx: number,
    ): Promise<void>;
    trySetBlueBrightnessEx(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      blueBrightnessEx: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetBlueBrightnessEx<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  blueBrightnessEx: number,
): Request<Broadcast> {
  const req = new Request([blueBrightnessEx], bBroadcast, 'SetBlueBrightnessEx');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMapping.BlueBrightnessExAddr;
  return req;
}
Session.prototype.SetBlueBrightnessEx = async function SetBlueBrightnessEx(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  blueBrightnessEx: number,
): Promise<void> {
  const req = createSetBlueBrightnessEx(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    blueBrightnessEx,
  );
  await this.connection.send(req);
};
Session.prototype.trySetBlueBrightnessEx = async function trySetBlueBrightnessEx(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  blueBrightnessEx: number,
): Promise<ErrorType | null> {
  const req = createSetBlueBrightnessEx(addr, portAddr, scanBoardAddr, false, blueBrightnessEx);
  return (await this.connection.trySend(req))?.ack ?? null;
};
