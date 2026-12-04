import { Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    ReadAllModuelTBS614Status(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      readLength: number,
    ): Promise<Buffer>;
    tryReadAllModuelTBS614Status(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      readLength: number,
    ): Promise<Packet | null>;
  }
}
export default function createReadAllModuelTBS614Status(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  readLength: number,
): Request {
  const req = new Request(readLength, 'ReadAllModuelTBS614Status');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMapping.Scanner_AllMonitorModuelTBS614DataAddr;
  return req;
}
Session.prototype.ReadAllModuelTBS614Status = async function ReadAllModuelTBS614Status(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  readLength: number,
): Promise<Buffer> {
  const req = createReadAllModuelTBS614Status(addr, portAddr, scanBoardAddr, readLength);
  return (await this.connection.send(req)).data;
};
Session.prototype.tryReadAllModuelTBS614Status = async function tryReadAllModuelTBS614Status(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  readLength: number,
): Promise<Packet | null> {
  const req = createReadAllModuelTBS614Status(addr, portAddr, scanBoardAddr, readLength);
  return this.connection.trySend(req);
};
