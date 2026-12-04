import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetABCDRollOver_1(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      isRollOver: boolean,
      isDescScan: boolean,
    ): Promise<void>;
    trySetABCDRollOver_1(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      isRollOver: boolean,
      isDescScan: boolean,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetABCDRollOver_1<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  isRollOver: boolean,
  isDescScan: boolean,
): Request<Broadcast> {
  let array: Buffer | null = Buffer.alloc(AddressMapping.ABCDRollOverOccupancy);
  array.writeUInt8(0 & 255, 0);
  if (isRollOver) {
    array.writeUInt8((setterPayload.at(array, 0) | 1) & 255, 0);
  }
  if (isDescScan) {
    array.writeUInt8((setterPayload.at(array, 0) | 2) & 255, 0);
  }
  let num: number = (AddressMapping.ABCDRollOverAddr >>> 16) & 65535;
  let num2: number = AddressMapping.ABCDRollOverAddr & 65535;
  if (array.length !== AddressMapping.ABCDRollOverOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetABCDRollOver_1');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetABCDRollOver_1 = async function SetABCDRollOver_1(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  isRollOver: boolean,
  isDescScan: boolean,
): Promise<void> {
  const req = createSetABCDRollOver_1(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    isRollOver,
    isDescScan,
  );
  await this.connection.send(req);
};
Session.prototype.trySetABCDRollOver_1 = async function trySetABCDRollOver_1(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  isRollOver: boolean,
  isDescScan: boolean,
): Promise<ErrorType | null> {
  const req = createSetABCDRollOver_1(addr, portAddr, scanBoardAddr, false, isRollOver, isDescScan);
  return (await this.connection.trySend(req))?.ack ?? null;
};
