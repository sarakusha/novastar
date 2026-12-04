import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetDVIEncryptAllInfo(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      isDviEncypt: boolean,
      sendCardSn: number[] | Buffer,
    ): Promise<void>;
    trySetDVIEncryptAllInfo(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      isDviEncypt: boolean,
      sendCardSn: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetDVIEncryptAllInfo<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  isDviEncypt: boolean,
  sendCardSn: number[] | Buffer,
): Request<Broadcast> {
  let array: Buffer | null = Buffer.alloc(AddressMapping.DVIEncryptAllInfoOccupancy);
  let num: number =
    ((AddressMapping.DviEncyptEnAddr - AddressMapping.DVIEncryptAllInfoAddr) >>> 0) | 0;
  if (isDviEncypt) {
    array.writeUInt8(5 & 255, num);
  } else {
    array.writeUInt8(255 & 255, num);
  }
  num = ((AddressMapping.PCMacAddrAddr - AddressMapping.DVIEncryptAllInfoAddr) >>> 0) | 0;
  setterPayload.copy(sendCardSn, 0, array, num, AddressMapping.PCMacAddrOccupancy);
  let num2: number = (AddressMapping.DVIEncryptAllInfoAddr >>> 16) & 65535;
  let num3: number = AddressMapping.DVIEncryptAllInfoAddr & 65535;
  if (array.length !== AddressMapping.DVIEncryptAllInfoOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetDVIEncryptAllInfo');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num2 * 65536 + num3;
  return req;
}
Session.prototype.SetDVIEncryptAllInfo = async function SetDVIEncryptAllInfo(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  isDviEncypt: boolean,
  sendCardSn: number[] | Buffer,
): Promise<void> {
  const req = createSetDVIEncryptAllInfo(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    isDviEncypt,
    sendCardSn,
  );
  await this.connection.send(req);
};
Session.prototype.trySetDVIEncryptAllInfo = async function trySetDVIEncryptAllInfo(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  isDviEncypt: boolean,
  sendCardSn: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetDVIEncryptAllInfo(
    addr,
    portAddr,
    scanBoardAddr,
    false,
    isDviEncypt,
    sendCardSn,
  );
  return (await this.connection.trySend(req))?.ack ?? null;
};
