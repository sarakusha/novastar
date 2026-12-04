import { decodeUIntLE, Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    ReadSenderZoom(addr: number): Promise<number>;
    tryReadSenderZoom(addr: number): Promise<Packet | null>;
  }
}
export default function createReadSenderZoom(addr: number): Request {
  const req = new Request(AddressMapping.SenderZoomAddrOccupancy, 'ReadSenderZoom');
  req.destination = addr;
  req.address = AddressMapping.SenderZoomAddr;
  return req;
}
Session.prototype.ReadSenderZoom = async function ReadSenderZoom(
  this: Session,
  addr: number,
): Promise<number> {
  const req = createReadSenderZoom(addr);
  return decodeUIntLE(await this.connection.send(req));
};
Session.prototype.tryReadSenderZoom = async function tryReadSenderZoom(
  this: Session,
  addr: number,
): Promise<Packet | null> {
  const req = createReadSenderZoom(addr);
  return this.connection.trySend(req);
};
