import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetLowGrayPullNew(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      data: number,
    ): Promise<void>;
    trySetLowGrayPullNew(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      data: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetLowGrayPullNew<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  data: number,
): Request<Broadcast> {
  const req = new Request([data], bBroadcast, 'SetLowGrayPullNew');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMapping.ScannerLowGrayXbitOpenAddr;
  return req;
}
Session.prototype.SetLowGrayPullNew = async function SetLowGrayPullNew(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  data: number,
): Promise<void> {
  const req = createSetLowGrayPullNew(addr, portAddr, scanBoardAddr, bBroadcast, data);
  await this.connection.send(req);
};
Session.prototype.trySetLowGrayPullNew = async function trySetLowGrayPullNew(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  data: number,
): Promise<ErrorType | null> {
  const req = createSetLowGrayPullNew(addr, portAddr, scanBoardAddr, false, data);
  return (await this.connection.trySend(req))?.ack ?? null;
};
