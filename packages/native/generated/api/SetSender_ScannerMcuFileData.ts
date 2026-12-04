import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetSender_ScannerMcuFileData(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      curPackIndex: number,
      max_OnePackLen: number,
      fileBytes: number[] | Buffer,
    ): Promise<void>;
    trySetSender_ScannerMcuFileData(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      curPackIndex: number,
      max_OnePackLen: number,
      fileBytes: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetSender_ScannerMcuFileData<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  curPackIndex: number,
  max_OnePackLen: number,
  fileBytes: number[] | Buffer,
): Request<Broadcast> {
  let array: Buffer | null;
  let num: number = Math.imul(curPackIndex, max_OnePackLen) | 0;
  if (num >= fileBytes.length) {
    throw new RangeError('Invalid request arguments');
  }
  let num2: number = (AddressMapping.Scanner_McuProgramLengthAddr + num) >>> 0;
  let num3: number = (num2 >>> 16) & 65535;
  let num4: number = num2 & 65535;
  if (((num + max_OnePackLen) | 0) <= fileBytes.length) {
    array = Buffer.alloc(max_OnePackLen);
    setterPayload.copy(fileBytes, num, array, 0, max_OnePackLen);
  } else {
    array = Buffer.alloc((fileBytes.length - num) | 0);
    setterPayload.copy(fileBytes, num, array, 0, array.length);
  }
  const req = new Request(array, bBroadcast, 'SetSender_ScannerMcuFileData');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num3 * 65536 + num4;
  return req;
}
Session.prototype.SetSender_ScannerMcuFileData = async function SetSender_ScannerMcuFileData(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  curPackIndex: number,
  max_OnePackLen: number,
  fileBytes: number[] | Buffer,
): Promise<void> {
  const req = createSetSender_ScannerMcuFileData(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    curPackIndex,
    max_OnePackLen,
    fileBytes,
  );
  await this.connection.send(req);
};
Session.prototype.trySetSender_ScannerMcuFileData = async function trySetSender_ScannerMcuFileData(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  curPackIndex: number,
  max_OnePackLen: number,
  fileBytes: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetSender_ScannerMcuFileData(
    addr,
    portAddr,
    scanBoardAddr,
    false,
    curPackIndex,
    max_OnePackLen,
    fileBytes,
  );
  return (await this.connection.trySend(req))?.ack ?? null;
};
