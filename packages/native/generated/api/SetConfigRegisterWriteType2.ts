import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetConfigRegisterWriteType2(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      data: number[] | Buffer,
    ): Promise<void>;
    trySetConfigRegisterWriteType2(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      data: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetConfigRegisterWriteType2<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  data: number[] | Buffer,
): Request<Broadcast> {
  const req = new Request(data, bBroadcast, 'SetConfigRegisterWriteType2');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMapping.ConfigRegisterWriteType2Addr;
  return req;
}
Session.prototype.SetConfigRegisterWriteType2 = async function SetConfigRegisterWriteType2(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  data: number[] | Buffer,
): Promise<void> {
  const req = createSetConfigRegisterWriteType2(addr, portAddr, scanBoardAddr, bBroadcast, data);
  await this.connection.send(req);
};
Session.prototype.trySetConfigRegisterWriteType2 = async function trySetConfigRegisterWriteType2(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  data: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetConfigRegisterWriteType2(addr, portAddr, scanBoardAddr, false, data);
  return (await this.connection.trySend(req))?.ack ?? null;
};
