import { decodeUIntLE, Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    ReadOutputScreenPixel(addr: number): Promise<number>;
    tryReadOutputScreenPixel(addr: number): Promise<Packet | null>;
  }
}
export default function createReadOutputScreenPixel(addr: number): Request {
  const req = new Request(AddressMapping.OutputScreenPixelOccupancy, 'ReadOutputScreenPixel');
  req.destination = addr;
  req.address = AddressMapping.OutputScreenPixelAddr;
  return req;
}
Session.prototype.ReadOutputScreenPixel = async function ReadOutputScreenPixel(
  this: Session,
  addr: number,
): Promise<number> {
  const req = createReadOutputScreenPixel(addr);
  return decodeUIntLE(await this.connection.send(req));
};
Session.prototype.tryReadOutputScreenPixel = async function tryReadOutputScreenPixel(
  this: Session,
  addr: number,
): Promise<Packet | null> {
  const req = createReadOutputScreenPixel(addr);
  return this.connection.trySend(req);
};
