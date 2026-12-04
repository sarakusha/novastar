import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetSender_ScannerFPGAFileData(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      curPackIndex: number,
      max_OnePackLen: number,
      fileBytes: number[] | Buffer,
    ): Promise<void>;
    trySetSender_ScannerFPGAFileData(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      curPackIndex: number,
      max_OnePackLen: number,
      fileBytes: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetSender_ScannerFPGAFileData<Broadcast extends boolean>(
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
  let num2: number = (AddressMapping.Scanner_FPGAProgramLengthAddr + num) >>> 0;
  let num3: number = (num2 >>> 16) & 65535;
  let num4: number = num2 & 65535;
  if (((num + max_OnePackLen) | 0) <= fileBytes.length) {
    array = Buffer.alloc(max_OnePackLen);
    setterPayload.copy(fileBytes, num, array, 0, max_OnePackLen);
  } else {
    array = Buffer.alloc((fileBytes.length - num) | 0);
    setterPayload.copy(fileBytes, num, array, 0, array.length);
  }
  const req = new Request(array, bBroadcast, 'SetSender_ScannerFPGAFileData');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num3 * 65536 + num4;
  return req;
}
Session.prototype.SetSender_ScannerFPGAFileData = async function SetSender_ScannerFPGAFileData(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  curPackIndex: number,
  max_OnePackLen: number,
  fileBytes: number[] | Buffer,
): Promise<void> {
  const req = createSetSender_ScannerFPGAFileData(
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
Session.prototype.trySetSender_ScannerFPGAFileData =
  async function trySetSender_ScannerFPGAFileData(
    this: Session,
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    curPackIndex: number,
    max_OnePackLen: number,
    fileBytes: number[] | Buffer,
  ): Promise<ErrorType | null> {
    const req = createSetSender_ScannerFPGAFileData(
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
