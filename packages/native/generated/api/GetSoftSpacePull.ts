import { Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    GetSoftSpacePull(addr: number, portAddr: number, scanBoardAddr: number): Promise<Buffer>;
    tryGetSoftSpacePull(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
    ): Promise<Packet | null>;
  }
}
export default function createGetSoftSpacePull(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
): Request {
  const req = new Request(AddressMapping.ScannerSoftSpaceOccupancy, 'GetSoftSpacePull');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMapping.ScannerSoftSpace;
  return req;
}
Session.prototype.GetSoftSpacePull = async function GetSoftSpacePull(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
): Promise<Buffer> {
  const req = createGetSoftSpacePull(addr, portAddr, scanBoardAddr);
  return (await this.connection.send(req)).data;
};
Session.prototype.tryGetSoftSpacePull = async function tryGetSoftSpacePull(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
): Promise<Packet | null> {
  const req = createGetSoftSpacePull(addr, portAddr, scanBoardAddr);
  return this.connection.trySend(req);
};
