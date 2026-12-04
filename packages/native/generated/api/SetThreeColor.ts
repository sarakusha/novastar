import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetThreeColor(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      partNumPerRef: number,
    ): Promise<void>;
    trySetThreeColor(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      partNumPerRef: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetThreeColor<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  partNumPerRef: number,
): Request<Broadcast> {
  const req = new Request([partNumPerRef], bBroadcast, 'SetThreeColor');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMapping.SerialDotsNumPerColorAddr;
  return req;
}
Session.prototype.SetThreeColor = async function SetThreeColor(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  partNumPerRef: number,
): Promise<void> {
  const req = createSetThreeColor(addr, portAddr, scanBoardAddr, bBroadcast, partNumPerRef);
  await this.connection.send(req);
};
Session.prototype.trySetThreeColor = async function trySetThreeColor(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  partNumPerRef: number,
): Promise<ErrorType | null> {
  const req = createSetThreeColor(addr, portAddr, scanBoardAddr, false, partNumPerRef);
  return (await this.connection.trySend(req))?.ack ?? null;
};
