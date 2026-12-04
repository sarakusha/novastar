import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import { LowGrayQueryModeEnum } from '../LowGrayQueryMode';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetNewOERamEnable_1(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      newOERamEnable: boolean,
      lowGrayQuery: LowGrayQueryModeEnum,
    ): Promise<void>;
    trySetNewOERamEnable_1(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      newOERamEnable: boolean,
      lowGrayQuery: LowGrayQueryModeEnum,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetNewOERamEnable_1<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  newOERamEnable: boolean,
  lowGrayQuery: LowGrayQueryModeEnum,
): Request<Broadcast> {
  let array: Buffer | null = Buffer.alloc(AddressMapping.NewOERamEnableOccupancy);
  if (newOERamEnable) {
    array.writeUInt8(setterPayload.at(array, 0) & 2 & 255 & 255, 0);
  } else {
    array.writeUInt8(setterPayload.at(array, 0) & 0 & 255 & 255, 0);
  }
  if (lowGrayQuery === LowGrayQueryModeEnum.GrayEnhance7) {
    array.writeUInt8((setterPayload.at(array, 0) | 16) & 255 & 255, 0);
  } else {
    array.writeUInt8(setterPayload.at(array, 0) & 255, 0);
  }
  let num: number = (AddressMapping.NewOERamEnableAddr >>> 16) & 65535;
  let num2: number = AddressMapping.NewOERamEnableAddr & 65535;
  if (array.length !== AddressMapping.NewOERamEnableOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetNewOERamEnable_1');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetNewOERamEnable_1 = async function SetNewOERamEnable_1(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  newOERamEnable: boolean,
  lowGrayQuery: LowGrayQueryModeEnum,
): Promise<void> {
  const req = createSetNewOERamEnable_1(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    newOERamEnable,
    lowGrayQuery,
  );
  await this.connection.send(req);
};
Session.prototype.trySetNewOERamEnable_1 = async function trySetNewOERamEnable_1(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  newOERamEnable: boolean,
  lowGrayQuery: LowGrayQueryModeEnum,
): Promise<ErrorType | null> {
  const req = createSetNewOERamEnable_1(
    addr,
    portAddr,
    scanBoardAddr,
    false,
    newOERamEnable,
    lowGrayQuery,
  );
  return (await this.connection.trySend(req))?.ack ?? null;
};
