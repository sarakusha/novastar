import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetBrightDarkLineFixStateEx(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      stateByte: number,
    ): Promise<void>;
    trySetBrightDarkLineFixStateEx(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      stateByte: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetBrightDarkLineFixStateEx<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  stateByte: number,
): Request<Broadcast> {
  let array: Buffer | null;
  array = Buffer.alloc(AddressMapping.BrightDarkLineFixStateOccupancy);
  array.writeUInt8(stateByte & 255, 0);
  let num: number = (AddressMapping.BrightDarkLineFixStateExAddr >>> 16) & 65535;
  let num2: number = AddressMapping.BrightDarkLineFixStateExAddr & 65535;
  if (array.length !== AddressMapping.BrightDarkLineFixStateOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetBrightDarkLineFixStateEx');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetBrightDarkLineFixStateEx = async function SetBrightDarkLineFixStateEx(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  stateByte: number,
): Promise<void> {
  const req = createSetBrightDarkLineFixStateEx(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    stateByte,
  );
  await this.connection.send(req);
};
Session.prototype.trySetBrightDarkLineFixStateEx = async function trySetBrightDarkLineFixStateEx(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  stateByte: number,
): Promise<ErrorType | null> {
  const req = createSetBrightDarkLineFixStateEx(addr, portAddr, scanBoardAddr, false, stateByte);
  return (await this.connection.trySend(req))?.ack ?? null;
};
