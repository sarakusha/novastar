import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetGammaMaxValue2053(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      GammaMaxValue2053: number,
    ): Promise<void>;
    trySetGammaMaxValue2053(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      GammaMaxValue2053: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetGammaMaxValue2053<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  GammaMaxValue2053: number,
): Request<Broadcast> {
  let array: Buffer | null = Buffer.from([Math.fround(GammaMaxValue2053) & 255, 0]);
  let num: number = Math.fround(
    Math.fround(GammaMaxValue2053) - Math.fround(setterPayload.at(array, 0) | 0),
  );
  array.writeUInt8(
    setterPayload.roundToEven(Math.fround(Math.fround(num) * 100), 1) & 255 & 255,
    1,
  );
  let num2: number = (AddressMapping.GammaMaxValue2053Addr >>> 16) & 65535;
  let num3: number = AddressMapping.GammaMaxValue2053Addr & 65535;
  if (array.length !== AddressMapping.GammaMaxValue2053Occupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetGammaMaxValue2053');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num2 * 65536 + num3;
  return req;
}
Session.prototype.SetGammaMaxValue2053 = async function SetGammaMaxValue2053(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  GammaMaxValue2053: number,
): Promise<void> {
  const req = createSetGammaMaxValue2053(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    GammaMaxValue2053,
  );
  await this.connection.send(req);
};
Session.prototype.trySetGammaMaxValue2053 = async function trySetGammaMaxValue2053(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  GammaMaxValue2053: number,
): Promise<ErrorType | null> {
  const req = createSetGammaMaxValue2053(addr, portAddr, scanBoardAddr, false, GammaMaxValue2053);
  return (await this.connection.trySend(req))?.ack ?? null;
};
