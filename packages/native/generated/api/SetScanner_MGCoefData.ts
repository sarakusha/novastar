import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetScanner_MGCoefData(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      mgCoef: number[] | Buffer,
      rgbType: number,
    ): Promise<void>;
    trySetScanner_MGCoefData(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      mgCoef: number[] | Buffer,
      rgbType: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetScanner_MGCoefData<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  mgCoef: number[] | Buffer,
  rgbType: number,
): Request<Broadcast> {
  let num: number = (AddressMapping.MagicGrayLutAddr >>> 16) & 65535;
  let num2: number = AddressMapping.MagicGrayLutAddr & 65535;
  switch (rgbType) {
    case 1:
      num = (AddressMapping.MagicGrayLut1Addr >>> 16) & 65535;
      num2 = AddressMapping.MagicGrayLut1Addr & 65535;
      break;
    case 2:
      num = (AddressMapping.MagicGrayLut2Addr >>> 16) & 65535;
      num2 = AddressMapping.MagicGrayLut2Addr & 65535;
      break;
  }
  const req = new Request(mgCoef, bBroadcast, 'SetScanner_MGCoefData');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetScanner_MGCoefData = async function SetScanner_MGCoefData(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  mgCoef: number[] | Buffer,
  rgbType: number,
): Promise<void> {
  const req = createSetScanner_MGCoefData(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    mgCoef,
    rgbType,
  );
  await this.connection.send(req);
};
Session.prototype.trySetScanner_MGCoefData = async function trySetScanner_MGCoefData(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  mgCoef: number[] | Buffer,
  rgbType: number,
): Promise<ErrorType | null> {
  const req = createSetScanner_MGCoefData(addr, portAddr, scanBoardAddr, false, mgCoef, rgbType);
  return (await this.connection.trySend(req))?.ack ?? null;
};
