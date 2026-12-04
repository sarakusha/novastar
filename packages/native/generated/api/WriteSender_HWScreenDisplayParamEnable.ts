import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    WriteSender_HWScreenDisplayParamEnable(
      addr: number,
      bBoradcast: boolean,
      data: number[] | Buffer,
    ): Promise<void>;
    tryWriteSender_HWScreenDisplayParamEnable(
      addr: number,
      data: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createWriteSender_HWScreenDisplayParamEnable<Broadcast extends boolean>(
  addr: number,
  bBoradcast: Broadcast,
  data: number[] | Buffer,
): Request<Broadcast> {
  const req = new Request(data, bBoradcast, 'WriteSender_HWScreenDisplayParamEnable');
  req.destination = addr;
  req.address = AddressMapping.Sender_HWScreenDisplayParamEnableAddr;
  return req;
}
Session.prototype.WriteSender_HWScreenDisplayParamEnable =
  async function WriteSender_HWScreenDisplayParamEnable(
    this: Session,
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = createWriteSender_HWScreenDisplayParamEnable(addr, bBoradcast, data);
    await this.connection.send(req);
  };
Session.prototype.tryWriteSender_HWScreenDisplayParamEnable =
  async function tryWriteSender_HWScreenDisplayParamEnable(
    this: Session,
    addr: number,
    data: number[] | Buffer,
  ): Promise<ErrorType | null> {
    const req = createWriteSender_HWScreenDisplayParamEnable(addr, false, data);
    return (await this.connection.trySend(req))?.ack ?? null;
  };
