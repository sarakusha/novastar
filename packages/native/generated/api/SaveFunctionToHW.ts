import { ErrorType, Request, Session } from '@novastar/codec';
declare module '@novastar/codec' {
  interface API {
    /** @deprecated Removed from NovaLCT 5.9.4. Retained for compatibility with older devices. */
    SaveFunctionToHW(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      saveToHW: number[] | Buffer,
    ): Promise<void>;
    /** @deprecated Removed from NovaLCT 5.9.4. Retained for compatibility with older devices. */
    trySaveFunctionToHW(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      saveToHW: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
/** @deprecated Removed from NovaLCT 5.9.4. Retained for compatibility with older devices. */
export default function createSaveFunctionToHW<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  saveToHW: number[] | Buffer,
): Request<Broadcast> {
  const req = new Request(saveToHW, bBroadcast, 'SaveFunctionToHW');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = 16777233;
  return req;
}
Session.prototype.SaveFunctionToHW = async function SaveFunctionToHW(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  saveToHW: number[] | Buffer,
): Promise<void> {
  const req = createSaveFunctionToHW(addr, portAddr, scanBoardAddr, bBroadcast, saveToHW);
  await this.connection.send(req);
};
Session.prototype.trySaveFunctionToHW = async function trySaveFunctionToHW(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  saveToHW: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSaveFunctionToHW(addr, portAddr, scanBoardAddr, false, saveToHW);
  return (await this.connection.trySend(req))?.ack ?? null;
};
