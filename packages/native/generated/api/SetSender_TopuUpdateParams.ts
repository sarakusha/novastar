import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetSender_TopuUpdateParams(
      addr: number,
      bBoradcast: boolean,
      data: number[] | Buffer,
    ): Promise<void>;
    trySetSender_TopuUpdateParams(addr: number, data: number[] | Buffer): Promise<ErrorType | null>;
  }
}
export default function createSetSender_TopuUpdateParams<Broadcast extends boolean>(
  addr: number,
  bBoradcast: Broadcast,
  data: number[] | Buffer,
): Request<Broadcast> {
  if (data.length !== AddressMapping.Sender_TopoEndCmdAddrOccupancy)
    throw new TypeError(`Invalid buffer size: ${data.length}`);
  const req = new Request(data, bBoradcast, 'SetSender_TopuUpdateParams');
  req.destination = addr;
  req.address = AddressMapping.Sender_TopoEndCmdAddraAddr;
  return req;
}
Session.prototype.SetSender_TopuUpdateParams = async function SetSender_TopuUpdateParams(
  this: Session,
  addr: number,
  bBoradcast: boolean,
  data: number[] | Buffer,
): Promise<void> {
  const req = createSetSender_TopuUpdateParams(addr, bBoradcast, data);
  await this.connection.send(req);
};
Session.prototype.trySetSender_TopuUpdateParams = async function trySetSender_TopuUpdateParams(
  this: Session,
  addr: number,
  data: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetSender_TopuUpdateParams(addr, false, data);
  return (await this.connection.trySend(req))?.ack ?? null;
};
