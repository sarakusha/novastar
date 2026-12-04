import { encodeUIntLE, ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetRcfgxKillMode(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      killMode: number,
    ): Promise<void>;
    trySetRcfgxKillMode(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      killMode: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetRcfgxKillMode<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  killMode: number,
): Request<Broadcast> {
  const $data = encodeUIntLE(killMode, AddressMapping.RcfgxKillModeOccupancy);
  const req = new Request($data, bBroadcast, 'SetRcfgxKillMode');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMapping.RcfgxKillModeAddr;
  return req;
}
Session.prototype.SetRcfgxKillMode = async function SetRcfgxKillMode(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  killMode: number,
): Promise<void> {
  const req = createSetRcfgxKillMode(addr, portAddr, scanBoardAddr, bBroadcast, killMode);
  await this.connection.send(req);
};
Session.prototype.trySetRcfgxKillMode = async function trySetRcfgxKillMode(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  killMode: number,
): Promise<ErrorType | null> {
  const req = createSetRcfgxKillMode(addr, portAddr, scanBoardAddr, false, killMode);
  return (await this.connection.trySend(req))?.ack ?? null;
};
