import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetCheckModuleFlashResult(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      checkModuleFlashResultInfo: {
        CorrectionCode: number;
        IsCheckResult: boolean;
      },
    ): Promise<void>;
    trySetCheckModuleFlashResult(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      checkModuleFlashResultInfo: {
        CorrectionCode: number;
        IsCheckResult: boolean;
      },
    ): Promise<ErrorType | null>;
  }
}
export default function createSetCheckModuleFlashResult<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  checkModuleFlashResultInfo: {
    CorrectionCode: number;
    IsCheckResult: boolean;
  },
): Request<Broadcast> {
  let array: Buffer | null = Buffer.from([
    (checkModuleFlashResultInfo.IsCheckResult ? 5 : 0) & 255,
    0,
    0,
    0,
    checkModuleFlashResultInfo.CorrectionCode & 255,
    (checkModuleFlashResultInfo.CorrectionCode >> 8) & 255,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
  ]);
  let num: number = (AddressMapping.CheckModuleFlashResultAddr >>> 16) & 65535;
  let num2: number = AddressMapping.CheckModuleFlashResultAddr & 65535;
  if (array.length !== AddressMapping.CheckModuleFlashResultOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetCheckModuleFlashResult');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetCheckModuleFlashResult = async function SetCheckModuleFlashResult(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  checkModuleFlashResultInfo: {
    CorrectionCode: number;
    IsCheckResult: boolean;
  },
): Promise<void> {
  const req = createSetCheckModuleFlashResult(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    checkModuleFlashResultInfo,
  );
  await this.connection.send(req);
};
Session.prototype.trySetCheckModuleFlashResult = async function trySetCheckModuleFlashResult(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  checkModuleFlashResultInfo: {
    CorrectionCode: number;
    IsCheckResult: boolean;
  },
): Promise<ErrorType | null> {
  const req = createSetCheckModuleFlashResult(
    addr,
    portAddr,
    scanBoardAddr,
    false,
    checkModuleFlashResultInfo,
  );
  return (await this.connection.trySend(req))?.ack ?? null;
};
