import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMappingScanner from '../AddressMappingScanner';
declare module '@novastar/codec' {
  interface API {
    SetAutoHotCorrectUpload(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      autoHotCorrect: boolean,
    ): Promise<void>;
    trySetAutoHotCorrectUpload(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      autoHotCorrect: boolean,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetAutoHotCorrectUpload<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  autoHotCorrect: boolean,
): Request<Broadcast> {
  const req = new Request(autoHotCorrect ? [128] : [0], bBroadcast, 'SetAutoHotCorrectUpload');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMappingScanner.AutoHotCorrectUploadAddr;
  return req;
}
Session.prototype.SetAutoHotCorrectUpload = async function SetAutoHotCorrectUpload(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  autoHotCorrect: boolean,
): Promise<void> {
  const req = createSetAutoHotCorrectUpload(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    autoHotCorrect,
  );
  await this.connection.send(req);
};
Session.prototype.trySetAutoHotCorrectUpload = async function trySetAutoHotCorrectUpload(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  autoHotCorrect: boolean,
): Promise<ErrorType | null> {
  const req = createSetAutoHotCorrectUpload(addr, portAddr, scanBoardAddr, false, autoHotCorrect);
  return (await this.connection.trySend(req))?.ack ?? null;
};
