import { ErrorType, Request, Session } from '@novastar/codec';
declare module '@novastar/codec' {
  interface API {
    WriteSender_HWScreenDisplayYXPDataValue(
      addr: number,
      bBoradcast: boolean,
      data: number[] | Buffer,
      sendAddr: number,
    ): Promise<void>;
    tryWriteSender_HWScreenDisplayYXPDataValue(
      addr: number,
      data: number[] | Buffer,
      sendAddr: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createWriteSender_HWScreenDisplayYXPDataValue<Broadcast extends boolean>(
  addr: number,
  bBoradcast: Broadcast,
  data: number[] | Buffer,
  sendAddr: number,
): Request<Broadcast> {
  const req = new Request(data, bBoradcast, 'WriteSender_HWScreenDisplayYXPDataValue');
  req.destination = addr;
  req.address = sendAddr;
  return req;
}
Session.prototype.WriteSender_HWScreenDisplayYXPDataValue =
  async function WriteSender_HWScreenDisplayYXPDataValue(
    this: Session,
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
    sendAddr: number,
  ): Promise<void> {
    const req = createWriteSender_HWScreenDisplayYXPDataValue(addr, bBoradcast, data, sendAddr);
    await this.connection.send(req);
  };
Session.prototype.tryWriteSender_HWScreenDisplayYXPDataValue =
  async function tryWriteSender_HWScreenDisplayYXPDataValue(
    this: Session,
    addr: number,
    data: number[] | Buffer,
    sendAddr: number,
  ): Promise<ErrorType | null> {
    const req = createWriteSender_HWScreenDisplayYXPDataValue(addr, false, data, sendAddr);
    return (await this.connection.trySend(req))?.ack ?? null;
  };
