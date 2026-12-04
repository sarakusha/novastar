import { Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    ReadSenderOutputResolution(addr: number): Promise<Buffer>;
    tryReadSenderOutputResolution(addr: number): Promise<Packet | null>;
  }
}
export default function createReadSenderOutputResolution(addr: number): Request {
  const req = new Request(AddressMapping.OutputResolutionOccupancy, 'ReadSenderOutputResolution');
  req.destination = addr;
  req.address = 33554432;
  return req;
}
Session.prototype.ReadSenderOutputResolution = async function ReadSenderOutputResolution(
  this: Session,
  addr: number,
): Promise<Buffer> {
  const req = createReadSenderOutputResolution(addr);
  return (await this.connection.send(req)).data;
};
Session.prototype.tryReadSenderOutputResolution = async function tryReadSenderOutputResolution(
  this: Session,
  addr: number,
): Promise<Packet | null> {
  const req = createReadSenderOutputResolution(addr);
  return this.connection.trySend(req);
};
