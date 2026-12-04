import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetSender_WordStockFileData(
      addr: number,
      bBroadcast: boolean,
      curPackIndex: number,
      max_OnePackLen: number,
      fileBytes: number[] | Buffer,
    ): Promise<void>;
    trySetSender_WordStockFileData(
      addr: number,
      curPackIndex: number,
      max_OnePackLen: number,
      fileBytes: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetSender_WordStockFileData<Broadcast extends boolean>(
  addr: number,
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
  let num2: number = (AddressMapping.Sender_WordStockProgramFileAddr + num) >>> 0;
  let num3: number = (num2 >>> 16) & 65535;
  let num4: number = num2 & 65535;
  if (((num + max_OnePackLen) | 0) <= fileBytes.length) {
    array = Buffer.alloc(max_OnePackLen);
    setterPayload.copy(fileBytes, num, array, 0, max_OnePackLen);
  } else {
    array = Buffer.alloc((fileBytes.length - num) | 0);
    setterPayload.copy(fileBytes, num, array, 0, array.length);
  }
  const req = new Request(array, bBroadcast, 'SetSender_WordStockFileData');
  req.destination = addr;
  req.address = num3 * 65536 + num4;
  return req;
}
Session.prototype.SetSender_WordStockFileData = async function SetSender_WordStockFileData(
  this: Session,
  addr: number,
  bBroadcast: boolean,
  curPackIndex: number,
  max_OnePackLen: number,
  fileBytes: number[] | Buffer,
): Promise<void> {
  const req = createSetSender_WordStockFileData(
    addr,
    bBroadcast,
    curPackIndex,
    max_OnePackLen,
    fileBytes,
  );
  await this.connection.send(req);
};
Session.prototype.trySetSender_WordStockFileData = async function trySetSender_WordStockFileData(
  this: Session,
  addr: number,
  curPackIndex: number,
  max_OnePackLen: number,
  fileBytes: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetSender_WordStockFileData(
    addr,
    false,
    curPackIndex,
    max_OnePackLen,
    fileBytes,
  );
  return (await this.connection.trySend(req))?.ack ?? null;
};
