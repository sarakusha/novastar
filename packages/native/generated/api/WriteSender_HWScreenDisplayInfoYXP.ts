import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    WriteSender_HWScreenDisplayInfoYXP(
      addr: number,
      bBoradcast: boolean,
      data: number[] | Buffer,
    ): Promise<void>;
    tryWriteSender_HWScreenDisplayInfoYXP(
      addr: number,
      data: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createWriteSender_HWScreenDisplayInfoYXP<Broadcast extends boolean>(
  addr: number,
  bBoradcast: Broadcast,
  data: number[] | Buffer,
): Request<Broadcast> {
  const req = new Request(data, bBoradcast, 'WriteSender_HWScreenDisplayInfoYXP');
  req.destination = addr;
  req.address = AddressMapping.Sender_HWScreenDisplayYXPParamAddr;
  return req;
}
Session.prototype.WriteSender_HWScreenDisplayInfoYXP =
  async function WriteSender_HWScreenDisplayInfoYXP(
    this: Session,
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = createWriteSender_HWScreenDisplayInfoYXP(addr, bBoradcast, data);
    await this.connection.send(req);
  };
Session.prototype.tryWriteSender_HWScreenDisplayInfoYXP =
  async function tryWriteSender_HWScreenDisplayInfoYXP(
    this: Session,
    addr: number,
    data: number[] | Buffer,
  ): Promise<ErrorType | null> {
    const req = createWriteSender_HWScreenDisplayInfoYXP(addr, false, data);
    return (await this.connection.trySend(req))?.ack ?? null;
  };
