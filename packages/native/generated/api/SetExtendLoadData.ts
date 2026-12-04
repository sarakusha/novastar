import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMappingScanner from '../AddressMappingScanner';
declare module '@novastar/codec' {
  interface API {
    SetExtendLoadData(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      data: number[] | Buffer,
    ): Promise<void>;
    trySetExtendLoadData(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      data: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetExtendLoadData<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  data: number[] | Buffer,
): Request<Broadcast> {
  const req = new Request(data, bBroadcast, 'SetExtendLoadData');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMappingScanner.ExtendLoadParameterAddr;
  return req;
}
Session.prototype.SetExtendLoadData = async function SetExtendLoadData(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  data: number[] | Buffer,
): Promise<void> {
  const req = createSetExtendLoadData(addr, portAddr, scanBoardAddr, bBroadcast, data);
  await this.connection.send(req);
};
Session.prototype.trySetExtendLoadData = async function trySetExtendLoadData(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  data: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetExtendLoadData(addr, portAddr, scanBoardAddr, false, data);
  return (await this.connection.trySend(req))?.ack ?? null;
};
