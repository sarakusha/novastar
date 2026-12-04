import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetSender_EncryptHandShake(addr: number, bBroadcast: boolean): Promise<void>;
    trySetSender_EncryptHandShake(addr: number): Promise<ErrorType | null>;
  }
}
export default function createSetSender_EncryptHandShake<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
): Request<Broadcast> {
  const req = new Request(
    [239, 254, 1, 128, 200, 58, 255, 71],
    bBroadcast,
    'SetSender_EncryptHandShake',
  );
  req.destination = addr;
  req.port = 255;
  req.rcvIndex = 255;
  req.address = AddressMapping.Sender_McuEncryptHandShakeAddr;
  return req;
}
Session.prototype.SetSender_EncryptHandShake = async function SetSender_EncryptHandShake(
  this: Session,
  addr: number,
  bBroadcast: boolean,
): Promise<void> {
  const req = createSetSender_EncryptHandShake(addr, bBroadcast);
  await this.connection.send(req);
};
Session.prototype.trySetSender_EncryptHandShake = async function trySetSender_EncryptHandShake(
  this: Session,
  addr: number,
): Promise<ErrorType | null> {
  const req = createSetSender_EncryptHandShake(addr, false);
  return (await this.connection.trySend(req))?.ack ?? null;
};
