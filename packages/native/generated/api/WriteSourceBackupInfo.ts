import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    WriteSourceBackupInfo(
      addr: number,
      bBroadcast: boolean,
      isEnable: boolean,
      groupSwapInfo: number[] | Buffer,
    ): Promise<void>;
    tryWriteSourceBackupInfo(
      addr: number,
      isEnable: boolean,
      groupSwapInfo: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createWriteSourceBackupInfo<Broadcast extends boolean>(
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
  array.writeUInt8(3 & 255, 1);
  setterPayload.copy(groupSwapInfo, 0, array, 16, groupSwapInfo.length);
  let num2: number = (AddressMapping.SourceBackupAddr >>> 16) & 65535;
  let num3: number = AddressMapping.SourceBackupAddr & 65535;
  if (array.length !== num) throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'WriteSourceBackupInfo');
  req.destination = addr;
  req.address = num2 * 65536 + num3;
  return req;
}
Session.prototype.WriteSourceBackupInfo = async function WriteSourceBackupInfo(
  this: Session,
  addr: number,
  bBroadcast: boolean,
  isEnable: boolean,
  groupSwapInfo: number[] | Buffer,
): Promise<void> {
  const req = createWriteSourceBackupInfo(addr, bBroadcast, isEnable, groupSwapInfo);
  await this.connection.send(req);
};
Session.prototype.tryWriteSourceBackupInfo = async function tryWriteSourceBackupInfo(
  this: Session,
  addr: number,
  isEnable: boolean,
  groupSwapInfo: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createWriteSourceBackupInfo(addr, false, isEnable, groupSwapInfo);
  return (await this.connection.trySend(req))?.ack ?? null;
};
