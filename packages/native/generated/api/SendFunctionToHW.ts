import { ErrorType, Request, Session } from '@novastar/codec';
declare module '@novastar/codec' {
  interface API {
    /** @deprecated Removed from NovaLCT 5.9.4. Retained for compatibility with older devices. */
    SendFunctionToHW(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      funParas: number[] | Buffer,
    ): Promise<void>;
    /** @deprecated Removed from NovaLCT 5.9.4. Retained for compatibility with older devices. */
    trySendFunctionToHW(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      funParas: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
/** @deprecated Removed from NovaLCT 5.9.4. Retained for compatibility with older devices. */
export default function createSendFunctionToHW<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  funParas: number[] | Buffer,
): Request<Broadcast> {
  const req = new Request(funParas, bBroadcast, 'SendFunctionToHW');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = 33554940;
  return req;
}
Session.prototype.SendFunctionToHW = async function SendFunctionToHW(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  funParas: number[] | Buffer,
): Promise<void> {
  const req = createSendFunctionToHW(addr, portAddr, scanBoardAddr, bBroadcast, funParas);
  await this.connection.send(req);
};
Session.prototype.trySendFunctionToHW = async function trySendFunctionToHW(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  funParas: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSendFunctionToHW(addr, portAddr, scanBoardAddr, false, funParas);
  return (await this.connection.trySend(req))?.ack ?? null;
};
