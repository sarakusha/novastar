import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    WriteSender_HWScreenDisplayDataParam(
      addr: number,
      bBoradcast: boolean,
      data: number[] | Buffer,
    ): Promise<void>;
    tryWriteSender_HWScreenDisplayDataParam(
      addr: number,
      data: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createWriteSender_HWScreenDisplayDataParam<Broadcast extends boolean>(
  addr: number,
  bBoradcast: Broadcast,
  data: number[] | Buffer,
): Request<Broadcast> {
  const req = new Request(data, bBoradcast, 'WriteSender_HWScreenDisplayDataParam');
  req.destination = addr;
  req.address = AddressMapping.Sender_HWScreenDisplayDataParamAddr;
  return req;
}
Session.prototype.WriteSender_HWScreenDisplayDataParam =
  async function WriteSender_HWScreenDisplayDataParam(
    this: Session,
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = createWriteSender_HWScreenDisplayDataParam(addr, bBoradcast, data);
    await this.connection.send(req);
  };
Session.prototype.tryWriteSender_HWScreenDisplayDataParam =
  async function tryWriteSender_HWScreenDisplayDataParam(
    this: Session,
    addr: number,
    data: number[] | Buffer,
  ): Promise<ErrorType | null> {
    const req = createWriteSender_HWScreenDisplayDataParam(addr, false, data);
    return (await this.connection.trySend(req))?.ack ?? null;
  };
