import { decodeUIntLE, Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    ReadSenderZoomEnable(addr: number): Promise<number>;
    tryReadSenderZoomEnable(addr: number): Promise<Packet | null>;
  }
}
export default function createReadSenderZoomEnable(addr: number): Request {
  const req = new Request(AddressMapping.Sender_VideoScalingModeOccupancy, 'ReadSenderZoomEnable');
  req.destination = addr;
  req.address = AddressMapping.Sender_VideoScalingModeAddr;
  return req;
}
Session.prototype.ReadSenderZoomEnable = async function ReadSenderZoomEnable(
  this: Session,
  addr: number,
): Promise<number> {
  const req = createReadSenderZoomEnable(addr);
  return decodeUIntLE(await this.connection.send(req));
};
Session.prototype.tryReadSenderZoomEnable = async function tryReadSenderZoomEnable(
  this: Session,
  addr: number,
): Promise<Packet | null> {
  const req = createReadSenderZoomEnable(addr);
  return this.connection.trySend(req);
};
