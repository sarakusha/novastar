import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetSender_AllFileLength(addr: number, bBroadcast: boolean, fileLen: number): Promise<void>;
    trySetSender_AllFileLength(addr: number, fileLen: number): Promise<ErrorType | null>;
  }
}
export default function createSetSender_AllFileLength<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
  fileLen: number,
): Request<Broadcast> {
  let num: number = (AddressMapping.Sender_AllFileProgramLengthAddr >>> 16) & 65535;
  let num2: number = AddressMapping.Sender_AllFileProgramLengthAddr & 65535;
  let array: Buffer | null = Buffer.alloc(4);
  for (let i = 0; i < 4; i++) {
    array.writeUInt8((fileLen >>> (Math.imul(i, 8) | 0)) & 255 & 255, i);
  }
  const req = new Request(array, bBroadcast, 'SetSender_AllFileLength');
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetSender_AllFileLength = async function SetSender_AllFileLength(
  this: Session,
  addr: number,
  bBroadcast: boolean,
  fileLen: number,
): Promise<void> {
  const req = createSetSender_AllFileLength(addr, bBroadcast, fileLen);
  await this.connection.send(req);
};
Session.prototype.trySetSender_AllFileLength = async function trySetSender_AllFileLength(
  this: Session,
  addr: number,
  fileLen: number,
): Promise<ErrorType | null> {
  const req = createSetSender_AllFileLength(addr, false, fileLen);
  return (await this.connection.trySend(req))?.ack ?? null;
};
