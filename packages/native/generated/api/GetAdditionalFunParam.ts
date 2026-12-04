import { Packet, Request, Session } from '@novastar/codec';
declare module '@novastar/codec' {
  interface API {
    GetAdditionalFunParam(addr: number, portAddr: number, scanBoardAddr: number): Promise<Buffer>;
    tryGetAdditionalFunParam(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
    ): Promise<Packet | null>;
  }
}
export default function createGetAdditionalFunParam(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
): Request {
  const req = new Request(3, 'GetAdditionalFunParam');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = 33555811;
  return req;
}
Session.prototype.GetAdditionalFunParam = async function GetAdditionalFunParam(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
): Promise<Buffer> {
  const req = createGetAdditionalFunParam(addr, portAddr, scanBoardAddr);
  return (await this.connection.send(req)).data;
};
Session.prototype.tryGetAdditionalFunParam = async function tryGetAdditionalFunParam(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
): Promise<Packet | null> {
  const req = createGetAdditionalFunParam(addr, portAddr, scanBoardAddr);
  return this.connection.trySend(req);
};
