import { Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    /** @deprecated Removed from NovaLCT 5.9.4. Retained for compatibility with older devices. */
    ReadResolutionExtend(addr: number): Promise<Buffer>;
    /** @deprecated Removed from NovaLCT 5.9.4. Retained for compatibility with older devices. */
    tryReadResolutionExtend(addr: number): Promise<Packet | null>;
  }
}
/** @deprecated Removed from NovaLCT 5.9.4. Retained for compatibility with older devices. */
export default function createReadResolutionExtend(addr: number): Request {
  const req = new Request(8, 'ReadResolutionExtend');
  req.destination = addr;
  req.address = AddressMapping.Sender_ResolutionExtendAddr;
  return req;
}
Session.prototype.ReadResolutionExtend = async function ReadResolutionExtend(
  this: Session,
  addr: number,
): Promise<Buffer> {
  const req = createReadResolutionExtend(addr);
  return (await this.connection.send(req)).data;
};
Session.prototype.tryReadResolutionExtend = async function tryReadResolutionExtend(
  this: Session,
  addr: number,
): Promise<Packet | null> {
  const req = createReadResolutionExtend(addr);
  return this.connection.trySend(req);
};
