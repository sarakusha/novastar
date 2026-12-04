import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMappingScanner from '../AddressMappingScanner';
declare module '@novastar/codec' {
  interface API {
    SetWhiteBrightness(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      whiteBrightness: number,
    ): Promise<void>;
    trySetWhiteBrightness(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      whiteBrightness: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetWhiteBrightness<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  whiteBrightness: number,
): Request<Broadcast> {
  const req = new Request(
    [whiteBrightness, whiteBrightness >>> 8],
    bBroadcast,
    'SetWhiteBrightness',
  );
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMappingScanner.Scanner_WhiteBrightAddr;
  return req;
}
Session.prototype.SetWhiteBrightness = async function SetWhiteBrightness(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  whiteBrightness: number,
): Promise<void> {
  const req = createSetWhiteBrightness(addr, portAddr, scanBoardAddr, bBroadcast, whiteBrightness);
  await this.connection.send(req);
};
Session.prototype.trySetWhiteBrightness = async function trySetWhiteBrightness(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  whiteBrightness: number,
): Promise<ErrorType | null> {
  const req = createSetWhiteBrightness(addr, portAddr, scanBoardAddr, false, whiteBrightness);
  return (await this.connection.trySend(req))?.ack ?? null;
};
