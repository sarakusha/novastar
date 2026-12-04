import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    WriteSourceBackupInfoNew(
      addr: number,
      bBroadcast: boolean,
      isEnable: boolean,
      groupSwapInfo: number[] | Buffer,
    ): Promise<void>;
    tryWriteSourceBackupInfoNew(
      addr: number,
      isEnable: boolean,
      groupSwapInfo: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createWriteSourceBackupInfoNew<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
  isEnable: boolean,
  groupSwapInfo: number[] | Buffer,
): Request<Broadcast> {
  let num: number = (groupSwapInfo.length + 16) | 0;
  let array: Buffer | null = Buffer.alloc(num);
  if (isEnable) {
    array.writeUInt8(91 & 255, 0);
  } else {
    array.writeUInt8(0 & 255, 0);
  }
  array.writeUInt8(setterPayload.parseHexAsDecimalByte((groupSwapInfo.length / 4) | 0) & 255, 1);
  setterPayload.copy(groupSwapInfo, 0, array, 16, groupSwapInfo.length);
  let num2: number = (AddressMapping.SourceBackupAddr >>> 16) & 65535;
  let num3: number = AddressMapping.SourceBackupAddr & 65535;
  if (array.length !== num) throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'WriteSourceBackupInfoNew');
  req.destination = addr;
  req.address = num2 * 65536 + num3;
  return req;
}
Session.prototype.WriteSourceBackupInfoNew = async function WriteSourceBackupInfoNew(
  this: Session,
  addr: number,
  bBroadcast: boolean,
  isEnable: boolean,
  groupSwapInfo: number[] | Buffer,
): Promise<void> {
  const req = createWriteSourceBackupInfoNew(addr, bBroadcast, isEnable, groupSwapInfo);
  await this.connection.send(req);
};
Session.prototype.tryWriteSourceBackupInfoNew = async function tryWriteSourceBackupInfoNew(
  this: Session,
  addr: number,
  isEnable: boolean,
  groupSwapInfo: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createWriteSourceBackupInfoNew(addr, false, isEnable, groupSwapInfo);
  return (await this.connection.trySend(req))?.ack ?? null;
};
