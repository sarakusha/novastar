import { decodeUIntLE, Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    GetWhiteBrightValue(addr: number, portAddr: number, scanBoardAddr: number): Promise<number>;
    tryGetWhiteBrightValue(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
    ): Promise<Packet | null>;
  }
}
export default function createGetWhiteBrightValue(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
): Request {
  const req = new Request(AddressMapping.ScannerWhiteBrightAddOccupancy, 'GetWhiteBrightValue');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMapping.ScannerWhiteBrightAdd;
  return req;
}
Session.prototype.GetWhiteBrightValue = async function GetWhiteBrightValue(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
): Promise<number> {
  const req = createGetWhiteBrightValue(addr, portAddr, scanBoardAddr);
  return decodeUIntLE(await this.connection.send(req));
};
Session.prototype.tryGetWhiteBrightValue = async function tryGetWhiteBrightValue(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
): Promise<Packet | null> {
  const req = createGetWhiteBrightValue(addr, portAddr, scanBoardAddr);
  return this.connection.trySend(req);
};
