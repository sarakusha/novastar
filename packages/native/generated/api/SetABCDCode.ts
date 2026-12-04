import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetABCDCode(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      aBCDCode: number[] | Buffer,
    ): Promise<void>;
    trySetABCDCode(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      aBCDCode: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetABCDCode<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  aBCDCode: number[] | Buffer,
): Request<Broadcast> {
  if (aBCDCode.length !== (Math.imul(AddressMapping.ABCDCodeOccupancy, 2) | 0)) {
    throw new RangeError('Invalid request arguments');
  }
  let array: Buffer | null = Buffer.alloc(AddressMapping.ABCDCodeOccupancy);
  for (let i = 0; i < AddressMapping.ABCDCodeOccupancy; i++) {
    array.writeUInt8(
      (((setterPayload.at(aBCDCode, Math.imul(i, 2) | 0) & 15) +
        ((setterPayload.at(aBCDCode, ((Math.imul(i, 2) | 0) + 1) | 0) & 15) << 4)) |
        0) &
        255 &
        255,
      i,
    );
  }
  let num: number = (AddressMapping.ABCDCodeAddr >>> 16) & 65535;
  let num2: number = AddressMapping.ABCDCodeAddr & 65535;
  if (array.length !== AddressMapping.ABCDCodeOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetABCDCode');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetABCDCode = async function SetABCDCode(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  aBCDCode: number[] | Buffer,
): Promise<void> {
  const req = createSetABCDCode(addr, portAddr, scanBoardAddr, bBroadcast, aBCDCode);
  await this.connection.send(req);
};
Session.prototype.trySetABCDCode = async function trySetABCDCode(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  aBCDCode: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetABCDCode(addr, portAddr, scanBoardAddr, false, aBCDCode);
  return (await this.connection.trySend(req))?.ack ?? null;
};
