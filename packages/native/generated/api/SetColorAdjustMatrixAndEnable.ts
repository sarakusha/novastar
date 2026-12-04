import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetColorAdjustMatrixAndEnable(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      isEnable: boolean,
      colorMatrix: number[] | Buffer,
    ): Promise<void>;
    trySetColorAdjustMatrixAndEnable(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      isEnable: boolean,
      colorMatrix: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetColorAdjustMatrixAndEnable<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  isEnable: boolean,
  colorMatrix: number[] | Buffer,
): Request<Broadcast> {
  let colorAdjustMatrixAndEnableOccupancy: number =
    AddressMapping.ColorAdjustMatrixAndEnableOccupancy;
  let array: Buffer | null = Buffer.alloc(colorAdjustMatrixAndEnableOccupancy);
  if (isEnable) {
    array.writeUInt8(2 & 255, 0);
  } else {
    array.writeUInt8(255 & 255, 0);
  }
  setterPayload.copy(colorMatrix, 0, array, 1, colorMatrix.length);
  let num: number = (AddressMapping.ColorAdjustMatrixAndEnableAddr >>> 16) & 65535;
  let num2: number = AddressMapping.ColorAdjustMatrixAndEnableAddr & 65535;
  if (array.length !== colorAdjustMatrixAndEnableOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetColorAdjustMatrixAndEnable');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetColorAdjustMatrixAndEnable = async function SetColorAdjustMatrixAndEnable(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  isEnable: boolean,
  colorMatrix: number[] | Buffer,
): Promise<void> {
  const req = createSetColorAdjustMatrixAndEnable(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    isEnable,
    colorMatrix,
  );
  await this.connection.send(req);
};
Session.prototype.trySetColorAdjustMatrixAndEnable =
  async function trySetColorAdjustMatrixAndEnable(
    this: Session,
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    isEnable: boolean,
    colorMatrix: number[] | Buffer,
  ): Promise<ErrorType | null> {
    const req = createSetColorAdjustMatrixAndEnable(
      addr,
      portAddr,
      scanBoardAddr,
      false,
      isEnable,
      colorMatrix,
    );
    return (await this.connection.trySend(req))?.ack ?? null;
  };
