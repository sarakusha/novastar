import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetSender8028_FPGA(
      addr: number,
      bBroadcast: boolean,
      curPackIndex: number,
      max_OnePackLen: number,
      fileBytes: number[] | Buffer,
    ): Promise<void>;
    trySetSender8028_FPGA(
      addr: number,
      curPackIndex: number,
      max_OnePackLen: number,
      fileBytes: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetSender8028_FPGA<Broadcast extends boolean>(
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
  let num2: number = (AddressMapping.Sender_FPGAProgramLengthThirdAddr + num) >>> 0;
  let num3: number = (num2 >>> 16) & 65535;
  let num4: number = num2 & 65535;
  if (((num + max_OnePackLen) | 0) <= fileBytes.length) {
    array = Buffer.alloc(max_OnePackLen);
    setterPayload.copy(fileBytes, num, array, 0, max_OnePackLen);
  } else {
    array = Buffer.alloc((fileBytes.length - num) | 0);
    setterPayload.copy(fileBytes, num, array, 0, array.length);
  }
  const req = new Request(array, bBroadcast, 'SetSender8028_FPGA');
  req.destination = addr;
  req.address = num3 * 65536 + num4;
  return req;
}
Session.prototype.SetSender8028_FPGA = async function SetSender8028_FPGA(
  this: Session,
  addr: number,
  bBroadcast: boolean,
  curPackIndex: number,
  max_OnePackLen: number,
  fileBytes: number[] | Buffer,
): Promise<void> {
  const req = createSetSender8028_FPGA(addr, bBroadcast, curPackIndex, max_OnePackLen, fileBytes);
  await this.connection.send(req);
};
Session.prototype.trySetSender8028_FPGA = async function trySetSender8028_FPGA(
  this: Session,
  addr: number,
  curPackIndex: number,
  max_OnePackLen: number,
  fileBytes: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetSender8028_FPGA(addr, false, curPackIndex, max_OnePackLen, fileBytes);
  return (await this.connection.trySend(req))?.ack ?? null;
};
