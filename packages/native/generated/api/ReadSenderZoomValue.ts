import { decodeUIntLE, Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    ReadSenderZoomValue(addr: number): Promise<number>;
    tryReadSenderZoomValue(addr: number): Promise<Packet | null>;
  }
}
export default function createReadSenderZoomValue(addr: number): Request {
  const req = new Request(
    AddressMapping.Sender_Sender_CustomZoomValueOccupancy,
    'ReadSenderZoomValue',
  );
  req.destination = addr;
  req.address = AddressMapping.Sender_CustomZoomValueAddr;
  return req;
}
Session.prototype.ReadSenderZoomValue = async function ReadSenderZoomValue(
  this: Session,
  addr: number,
): Promise<number> {
  const req = createReadSenderZoomValue(addr);
  return decodeUIntLE(await this.connection.send(req));
};
Session.prototype.tryReadSenderZoomValue = async function tryReadSenderZoomValue(
  this: Session,
  addr: number,
): Promise<Packet | null> {
  const req = createReadSenderZoomValue(addr);
  return this.connection.trySend(req);
};
