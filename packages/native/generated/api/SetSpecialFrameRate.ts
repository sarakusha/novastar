import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetSpecialFrameRate(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      FrameValue: number[] | Buffer,
    ): Promise<void>;
    trySetSpecialFrameRate(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      FrameValue: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetSpecialFrameRate<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  FrameValue: number[] | Buffer,
): Request<Broadcast> {
  let num: number = (AddressMapping.SpecialFrameRateAddr >>> 16) & 65535;
  let num2: number = AddressMapping.SpecialFrameRateAddr & 65535;
  let array: Buffer | null = Buffer.alloc(AddressMapping.SpecialFrameRateOccupancy);
  setterPayload.copy(FrameValue, 0, array, 0, array.length);
  const req = new Request(array, bBroadcast, 'SetSpecialFrameRate');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetSpecialFrameRate = async function SetSpecialFrameRate(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  FrameValue: number[] | Buffer,
): Promise<void> {
  const req = createSetSpecialFrameRate(addr, portAddr, scanBoardAddr, bBroadcast, FrameValue);
  await this.connection.send(req);
};
Session.prototype.trySetSpecialFrameRate = async function trySetSpecialFrameRate(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  FrameValue: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetSpecialFrameRate(addr, portAddr, scanBoardAddr, false, FrameValue);
  return (await this.connection.trySend(req))?.ack ?? null;
};
