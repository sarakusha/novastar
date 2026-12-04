import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    ResetDVIEncryptAllInfo(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
    ): Promise<void>;
    tryResetDVIEncryptAllInfo(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createResetDVIEncryptAllInfo<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
): Request<Broadcast> {
  let array: Buffer | null = Buffer.alloc(AddressMapping.DVIEncryptAllInfoOccupancy);
  for (let i = 0; i < AddressMapping.DVIEncryptAllInfoOccupancy; i++) {
    array.writeUInt8(255 & 255, i);
  }
  let num: number = (AddressMapping.DVIEncryptAllInfoAddr >>> 16) & 65535;
  let num2: number = AddressMapping.DVIEncryptAllInfoAddr & 65535;
  if (array.length !== AddressMapping.DVIEncryptAllInfoOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'ResetDVIEncryptAllInfo');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.ResetDVIEncryptAllInfo = async function ResetDVIEncryptAllInfo(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
): Promise<void> {
  const req = createResetDVIEncryptAllInfo(addr, portAddr, scanBoardAddr, bBroadcast);
  await this.connection.send(req);
};
Session.prototype.tryResetDVIEncryptAllInfo = async function tryResetDVIEncryptAllInfo(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
): Promise<ErrorType | null> {
  const req = createResetDVIEncryptAllInfo(addr, portAddr, scanBoardAddr, false);
  return (await this.connection.trySend(req))?.ack ?? null;
};
