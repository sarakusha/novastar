import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetSender_ResetDVIEncrypt(addr: number, bBroadcast: boolean): Promise<void>;
    trySetSender_ResetDVIEncrypt(addr: number): Promise<ErrorType | null>;
  }
}
export default function createSetSender_ResetDVIEncrypt<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
): Request<Broadcast> {
  let array: Buffer | null = Buffer.alloc(AddressMapping.Sender_EncryptAllInfoOccupancy);
  for (let i = 0; i < AddressMapping.Sender_EncryptAllInfoOccupancy; i++) {
    array.writeUInt8(255 & 255, i);
  }
  let num: number = (AddressMapping.Sender_EnableDVIEncryptAddr >>> 16) & 65535;
  let num2: number = AddressMapping.Sender_EnableDVIEncryptAddr & 65535;
  if (array.length !== AddressMapping.Sender_EncryptAllInfoOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetSender_ResetDVIEncrypt');
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetSender_ResetDVIEncrypt = async function SetSender_ResetDVIEncrypt(
  this: Session,
  addr: number,
  bBroadcast: boolean,
): Promise<void> {
  const req = createSetSender_ResetDVIEncrypt(addr, bBroadcast);
  await this.connection.send(req);
};
Session.prototype.trySetSender_ResetDVIEncrypt = async function trySetSender_ResetDVIEncrypt(
  this: Session,
  addr: number,
): Promise<ErrorType | null> {
  const req = createSetSender_ResetDVIEncrypt(addr, false);
  return (await this.connection.trySend(req))?.ack ?? null;
};
