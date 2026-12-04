import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetLowlumCorrectionOn(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
    ): Promise<void>;
    trySetLowlumCorrectionOn(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetLowlumCorrectionOn<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
): Request<Broadcast> {
  const req = new Request([0], bBroadcast, 'SetLowlumCorrectionOn');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMapping.LowlumCorrectionOnAddr;
  return req;
}
Session.prototype.SetLowlumCorrectionOn = async function SetLowlumCorrectionOn(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
): Promise<void> {
  const req = createSetLowlumCorrectionOn(addr, portAddr, scanBoardAddr, bBroadcast);
  await this.connection.send(req);
};
Session.prototype.trySetLowlumCorrectionOn = async function trySetLowlumCorrectionOn(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
): Promise<ErrorType | null> {
  const req = createSetLowlumCorrectionOn(addr, portAddr, scanBoardAddr, false);
  return (await this.connection.trySend(req))?.ack ?? null;
};
