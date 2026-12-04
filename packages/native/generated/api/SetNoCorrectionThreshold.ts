import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetNoCorrectionThreshold(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      threshold: Array<number>,
    ): Promise<void>;
    trySetNoCorrectionThreshold(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      threshold: Array<number>,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetNoCorrectionThreshold<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  threshold: Array<number>,
): Request<Broadcast> {
  if (threshold === null || threshold.length === 0) {
    throw new RangeError('Invalid request arguments');
  }
  let array: Buffer | null = Buffer.alloc(AddressMapping.NoCorrectionThresholdOccupancy);
  let num: number;
  for (let i = 0; i < threshold.length; i++) {
    num = 0;
    for (let j = 0; j < AddressMapping.OneNoCorrectionThresholdOccupancy; j++) {
      array.writeUInt8(
        (setterPayload.at(threshold, i) >> num) & 255 & 255,
        ((Math.imul(i, AddressMapping.OneNoCorrectionThresholdOccupancy) | 0) + j) | 0,
      );
      num = (num + 8) | 0;
    }
  }
  let num2: number = (AddressMapping.NoCorrectionThresholdAddr >>> 16) & 65535;
  let num3: number = AddressMapping.NoCorrectionThresholdAddr & 65535;
  if (array.length !== AddressMapping.NoCorrectionThresholdOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetNoCorrectionThreshold');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num2 * 65536 + num3;
  return req;
}
Session.prototype.SetNoCorrectionThreshold = async function SetNoCorrectionThreshold(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  threshold: Array<number>,
): Promise<void> {
  const req = createSetNoCorrectionThreshold(addr, portAddr, scanBoardAddr, bBroadcast, threshold);
  await this.connection.send(req);
};
Session.prototype.trySetNoCorrectionThreshold = async function trySetNoCorrectionThreshold(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  threshold: Array<number>,
): Promise<ErrorType | null> {
  const req = createSetNoCorrectionThreshold(addr, portAddr, scanBoardAddr, false, threshold);
  return (await this.connection.trySend(req))?.ack ?? null;
};
