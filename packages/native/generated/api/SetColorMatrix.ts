import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetColorMatrix(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      colorMatrix: Array<number>,
    ): Promise<void>;
    trySetColorMatrix(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      colorMatrix: Array<number>,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetColorMatrix<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  colorMatrix: Array<number>,
): Request<Broadcast> {
  if (colorMatrix === null) {
    throw new RangeError('Invalid request arguments');
  }
  let array: Buffer | null = Buffer.alloc(
    Math.imul(AddressMapping.ColorMatrixOccupancy, AddressMapping.ColorMatrixNum) | 0,
  );
  for (let i = 0; i < AddressMapping.ColorMatrixNum; i++) {
    array.writeUInt8(setterPayload.at(colorMatrix, i) & 255 & 255, Math.imul(2, i) | 0);
    array.writeUInt8(
      (setterPayload.at(colorMatrix, i) >> 8) & 255 & 255,
      ((Math.imul(2, i) | 0) + 1) | 0,
    );
  }
  let num: number = (AddressMapping.ColorMatrixAddr >>> 16) & 65535;
  let num2: number = AddressMapping.ColorMatrixAddr & 65535;
  if (
    array.length !==
    (Math.imul(AddressMapping.ColorMatrixOccupancy, AddressMapping.ColorMatrixNum) | 0)
  )
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetColorMatrix');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetColorMatrix = async function SetColorMatrix(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  colorMatrix: Array<number>,
): Promise<void> {
  const req = createSetColorMatrix(addr, portAddr, scanBoardAddr, bBroadcast, colorMatrix);
  await this.connection.send(req);
};
Session.prototype.trySetColorMatrix = async function trySetColorMatrix(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  colorMatrix: Array<number>,
): Promise<ErrorType | null> {
  const req = createSetColorMatrix(addr, portAddr, scanBoardAddr, false, colorMatrix);
  return (await this.connection.trySend(req))?.ack ?? null;
};
