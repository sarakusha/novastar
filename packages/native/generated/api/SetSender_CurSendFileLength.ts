import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetSender_CurSendFileLength(addr: number, bBroadcast: boolean, fileLen: number): Promise<void>;
    trySetSender_CurSendFileLength(addr: number, fileLen: number): Promise<ErrorType | null>;
  }
}
export default function createSetSender_CurSendFileLength<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
  fileLen: number,
): Request<Broadcast> {
  let num: number = (AddressMapping.Sender_CurFileProgramLengthAddr >>> 16) & 65535;
  let num2: number = AddressMapping.Sender_CurFileProgramLengthAddr & 65535;
  let array: Buffer | null = Buffer.alloc(4);
  for (let i = 0; i < 4; i++) {
    array.writeUInt8((fileLen >>> (Math.imul(i, 8) | 0)) & 255 & 255, i);
  }
  const req = new Request(array, bBroadcast, 'SetSender_CurSendFileLength');
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetSender_CurSendFileLength = async function SetSender_CurSendFileLength(
  this: Session,
  addr: number,
  bBroadcast: boolean,
  fileLen: number,
): Promise<void> {
  const req = createSetSender_CurSendFileLength(addr, bBroadcast, fileLen);
  await this.connection.send(req);
};
Session.prototype.trySetSender_CurSendFileLength = async function trySetSender_CurSendFileLength(
  this: Session,
  addr: number,
  fileLen: number,
): Promise<ErrorType | null> {
  const req = createSetSender_CurSendFileLength(addr, false, fileLen);
  return (await this.connection.trySend(req))?.ack ?? null;
};
