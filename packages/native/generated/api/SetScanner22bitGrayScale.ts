import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetScanner22bitGrayScale(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      data: number[] | Buffer,
      colorType: number,
    ): Promise<void>;
    trySetScanner22bitGrayScale(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      data: number[] | Buffer,
      colorType: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetScanner22bitGrayScale<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  data: number[] | Buffer,
  colorType: number,
): Request<Broadcast> {
  let num: number;
  let num2: number;
  switch (colorType) {
    case 0:
      num = (AddressMapping.Scanner_GrayScale22RedAddr >>> 16) & 65535;
      num2 = AddressMapping.Scanner_GrayScale22RedAddr & 65535;
      break;
    case 1:
      num = (AddressMapping.Scanner_GrayScale22GreenAddr >>> 16) & 65535;
      num2 = AddressMapping.Scanner_GrayScale22GreenAddr & 65535;
      break;
    case 2:
      num = (AddressMapping.Scanner_GrayScale22BlueAddr >>> 16) & 65535;
      num2 = AddressMapping.Scanner_GrayScale22BlueAddr & 65535;
      break;
    default:
      num = (AddressMapping.Scanner_GrayScale22RedAddr >>> 16) & 65535;
      num2 = AddressMapping.Scanner_GrayScale22RedAddr & 65535;
      break;
  }
  const req = new Request(data, bBroadcast, 'SetScanner22bitGrayScale');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetScanner22bitGrayScale = async function SetScanner22bitGrayScale(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  data: number[] | Buffer,
  colorType: number,
): Promise<void> {
  const req = createSetScanner22bitGrayScale(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    data,
    colorType,
  );
  await this.connection.send(req);
};
Session.prototype.trySetScanner22bitGrayScale = async function trySetScanner22bitGrayScale(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  data: number[] | Buffer,
  colorType: number,
): Promise<ErrorType | null> {
  const req = createSetScanner22bitGrayScale(addr, portAddr, scanBoardAddr, false, data, colorType);
  return (await this.connection.trySend(req))?.ack ?? null;
};
