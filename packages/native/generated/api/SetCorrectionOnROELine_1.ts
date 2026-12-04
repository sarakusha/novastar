import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import { CorrectTypeEnum } from '../CorrectType';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetCorrectionOnROELine_1(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      isOpenCorrect: boolean,
      type: CorrectTypeEnum,
      retainClrInfo: boolean,
    ): Promise<void>;
    trySetCorrectionOnROELine_1(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      isOpenCorrect: boolean,
      type: CorrectTypeEnum,
      retainClrInfo: boolean,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetCorrectionOnROELine_1<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  isOpenCorrect: boolean,
  type: CorrectTypeEnum,
  retainClrInfo: boolean,
): Request<Broadcast> {
  let array: Buffer | null = Buffer.alloc(AddressMapping.CorrectionOnOccupancy);
  array.writeUInt8(0 & 255, 0);
  array.writeUInt8((setterPayload.at(array, 0) | (isOpenCorrect ? 1 : 0)) & 255 & 255, 0);
  array.writeUInt8((setterPayload.at(array, 0) | ((type | 0) << 1)) & 255 & 255, 0);
  array.writeUInt8((setterPayload.at(array, 0) | (!retainClrInfo ? 4 : 0)) & 255 & 255, 0);
  if (isOpenCorrect) {
    array.writeUInt8((setterPayload.at(array, 0) | 64) & 255 & 255, 0);
  }
  let num: number = (AddressMapping.CorrectionOnAddr >>> 16) & 65535;
  let num2: number = AddressMapping.CorrectionOnAddr & 65535;
  if (array.length !== AddressMapping.CorrectionOnOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetCorrectionOnROELine_1');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetCorrectionOnROELine_1 = async function SetCorrectionOnROELine_1(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  isOpenCorrect: boolean,
  type: CorrectTypeEnum,
  retainClrInfo: boolean,
): Promise<void> {
  const req = createSetCorrectionOnROELine_1(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    isOpenCorrect,
    type,
    retainClrInfo,
  );
  await this.connection.send(req);
};
Session.prototype.trySetCorrectionOnROELine_1 = async function trySetCorrectionOnROELine_1(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  isOpenCorrect: boolean,
  type: CorrectTypeEnum,
  retainClrInfo: boolean,
): Promise<ErrorType | null> {
  const req = createSetCorrectionOnROELine_1(
    addr,
    portAddr,
    scanBoardAddr,
    false,
    isOpenCorrect,
    type,
    retainClrInfo,
  );
  return (await this.connection.trySend(req))?.ack ?? null;
};
