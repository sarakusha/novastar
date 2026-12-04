import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    WriteMonitorDataSwapInfo(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      isEnable: boolean,
      groupSwapInfo: number[] | Buffer,
    ): Promise<void>;
    tryWriteMonitorDataSwapInfo(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      isEnable: boolean,
      groupSwapInfo: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createWriteMonitorDataSwapInfo<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  isEnable: boolean,
  groupSwapInfo: number[] | Buffer,
): Request<Broadcast> {
  let num: number = (groupSwapInfo.length + 4) | 0;
  let array: Buffer | null = Buffer.alloc(num);
  if (isEnable) {
    array.writeUInt8(5 & 255, 0);
    array.writeUInt8(0 & 255, 1);
    array.writeUInt8(0 & 255, 2);
    array.writeUInt8(0 & 255, 3);
  } else {
    array.writeUInt8(0 & 255, 0);
    array.writeUInt8(0 & 255, 1);
    array.writeUInt8(0 & 255, 2);
    array.writeUInt8(0 & 255, 3);
  }
  setterPayload.copy(groupSwapInfo, 0, array, 4, groupSwapInfo.length);
  let num2: number = (AddressMapping.MonitorGroupSwapInfoAndEnAddr >>> 16) & 65535;
  let num3: number = AddressMapping.MonitorGroupSwapInfoAndEnAddr & 65535;
  if (array.length !== num) throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'WriteMonitorDataSwapInfo');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num2 * 65536 + num3;
  return req;
}
Session.prototype.WriteMonitorDataSwapInfo = async function WriteMonitorDataSwapInfo(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  isEnable: boolean,
  groupSwapInfo: number[] | Buffer,
): Promise<void> {
  const req = createWriteMonitorDataSwapInfo(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    isEnable,
    groupSwapInfo,
  );
  await this.connection.send(req);
};
Session.prototype.tryWriteMonitorDataSwapInfo = async function tryWriteMonitorDataSwapInfo(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  isEnable: boolean,
  groupSwapInfo: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createWriteMonitorDataSwapInfo(
    addr,
    portAddr,
    scanBoardAddr,
    false,
    isEnable,
    groupSwapInfo,
  );
  return (await this.connection.trySend(req))?.ack ?? null;
};
