import { encodeUIntLE, ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetRgbCodeCbb(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      red: number,
      green: number,
      blue: number,
      virtualRed: number,
    ): Promise<void>;
    trySetRgbCodeCbb(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      red: number,
      green: number,
      blue: number,
      virtualRed: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetRgbCodeCbb<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  red: number,
  green: number,
  blue: number,
  virtualRed: number,
): Request<Broadcast> {
  const $data = encodeUIntLE(
    red | (green << 2) | (blue << 4) | (virtualRed << 6),
    AddressMapping.RgbCodeOccupancy,
  );
  const req = new Request($data, bBroadcast, 'SetRgbCodeCbb');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = 33556606;
  return req;
}
Session.prototype.SetRgbCodeCbb = async function SetRgbCodeCbb(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  red: number,
  green: number,
  blue: number,
  virtualRed: number,
): Promise<void> {
  const req = createSetRgbCodeCbb(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    red,
    green,
    blue,
    virtualRed,
  );
  await this.connection.send(req);
};
Session.prototype.trySetRgbCodeCbb = async function trySetRgbCodeCbb(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  red: number,
  green: number,
  blue: number,
  virtualRed: number,
): Promise<ErrorType | null> {
  const req = createSetRgbCodeCbb(
    addr,
    portAddr,
    scanBoardAddr,
    false,
    red,
    green,
    blue,
    virtualRed,
  );
  return (await this.connection.trySend(req))?.ack ?? null;
};
