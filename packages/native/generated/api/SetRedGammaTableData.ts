import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetRedGammaTableData(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      data: number[] | Buffer,
      is22Bit: boolean,
    ): Promise<void>;
    trySetRedGammaTableData(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      data: number[] | Buffer,
      is22Bit: boolean,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetRedGammaTableData<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  data: number[] | Buffer,
  is22Bit: boolean,
): Request<Broadcast> {
  let num: number = (AddressMapping.RedGammaTableAddr >>> 16) & 65535;
  let num2: number = AddressMapping.RedGammaTableAddr & 65535;
  if (is22Bit) {
    num = (AddressMapping.RedGammaTableAddr_22bit >>> 16) & 65535;
    num2 = AddressMapping.RedGammaTableAddr_22bit & 65535;
  }
  const req = new Request(data, bBroadcast, 'SetRedGammaTableData');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetRedGammaTableData = async function SetRedGammaTableData(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  data: number[] | Buffer,
  is22Bit: boolean,
): Promise<void> {
  const req = createSetRedGammaTableData(addr, portAddr, scanBoardAddr, bBroadcast, data, is22Bit);
  await this.connection.send(req);
};
Session.prototype.trySetRedGammaTableData = async function trySetRedGammaTableData(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  data: number[] | Buffer,
  is22Bit: boolean,
): Promise<ErrorType | null> {
  const req = createSetRedGammaTableData(addr, portAddr, scanBoardAddr, false, data, is22Bit);
  return (await this.connection.trySend(req))?.ack ?? null;
};
