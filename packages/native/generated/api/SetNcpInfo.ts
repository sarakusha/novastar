import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetNcpInfo(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
    ): Promise<void>;
    trySetNcpInfo(addr: number, portAddr: number, scanBoardAddr: number): Promise<ErrorType | null>;
  }
}
export default function createSetNcpInfo<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
): Request<Broadcast> {
  const req = new Request([92], bBroadcast, 'SetNcpInfo');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMapping.NcpCabinetInfoAddr;
  return req;
}
Session.prototype.SetNcpInfo = async function SetNcpInfo(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
): Promise<void> {
  const req = createSetNcpInfo(addr, portAddr, scanBoardAddr, bBroadcast);
  await this.connection.send(req);
};
Session.prototype.trySetNcpInfo = async function trySetNcpInfo(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
): Promise<ErrorType | null> {
  const req = createSetNcpInfo(addr, portAddr, scanBoardAddr, false);
  return (await this.connection.trySend(req))?.ack ?? null;
};
