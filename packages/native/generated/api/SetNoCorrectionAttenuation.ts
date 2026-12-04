import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetNoCorrectionAttenuation(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      attenuation: Array<number>,
    ): Promise<void>;
    trySetNoCorrectionAttenuation(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      attenuation: Array<number>,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetNoCorrectionAttenuation<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  attenuation: Array<number>,
): Request<Broadcast> {
  if (attenuation === null || attenuation.length === 0) {
    throw new RangeError('Invalid request arguments');
  }
  let array: Buffer | null = Buffer.alloc(AddressMapping.NoCorrectionAttenuationOccupancy);
  let num: number;
  for (let i = 0; i < attenuation.length; i++) {
    num = 0;
    for (let j = 0; j < AddressMapping.OneNoCorrectionAttenuationOccupancy; j++) {
      array.writeUInt8(
        (setterPayload.at(attenuation, i) >> num) & 255 & 255,
        ((Math.imul(i, AddressMapping.OneNoCorrectionAttenuationOccupancy) | 0) + j) | 0,
      );
      num = (num + 8) | 0;
    }
  }
  let num2: number = (AddressMapping.NoCorrectionAttenuationAddr >>> 16) & 65535;
  let num3: number = AddressMapping.NoCorrectionAttenuationAddr & 65535;
  if (array.length !== AddressMapping.NoCorrectionAttenuationOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetNoCorrectionAttenuation');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num2 * 65536 + num3;
  return req;
}
Session.prototype.SetNoCorrectionAttenuation = async function SetNoCorrectionAttenuation(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  attenuation: Array<number>,
): Promise<void> {
  const req = createSetNoCorrectionAttenuation(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    attenuation,
  );
  await this.connection.send(req);
};
Session.prototype.trySetNoCorrectionAttenuation = async function trySetNoCorrectionAttenuation(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  attenuation: Array<number>,
): Promise<ErrorType | null> {
  const req = createSetNoCorrectionAttenuation(addr, portAddr, scanBoardAddr, false, attenuation);
  return (await this.connection.trySend(req))?.ack ?? null;
};
