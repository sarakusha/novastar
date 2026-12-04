import { Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    ReadSenderPararms(addr: number): Promise<Buffer>;
    tryReadSenderPararms(addr: number): Promise<Packet | null>;
  }
}
export default function createReadSenderPararms(addr: number): Request {
  const req = new Request(AddressMapping.Sender_AllDataSpaceOccupancy, 'ReadSenderPararms');
  req.destination = addr;
  req.address = AddressMapping.Sender_AllDataAddr;
  return req;
}
Session.prototype.ReadSenderPararms = async function ReadSenderPararms(
  this: Session,
  addr: number,
): Promise<Buffer> {
  const req = createReadSenderPararms(addr);
  return (await this.connection.send(req)).data;
};
Session.prototype.tryReadSenderPararms = async function tryReadSenderPararms(
  this: Session,
  addr: number,
): Promise<Packet | null> {
  const req = createReadSenderPararms(addr);
  return this.connection.trySend(req);
};
