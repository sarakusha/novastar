import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetScannerGrayScale(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      data: number[] | Buffer,
      colorType: number,
    ): Promise<void>;
    trySetScannerGrayScale(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      data: number[] | Buffer,
      colorType: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetScannerGrayScale<Broadcast extends boolean>(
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
      num = (AddressMapping.Scanner_GrayScaleRedAddr >>> 16) & 65535;
      num2 = AddressMapping.Scanner_GrayScaleRedAddr & 65535;
      break;
    case 1:
      num = (AddressMapping.Scanner_GrayScaleGreenAddr >>> 16) & 65535;
      num2 = AddressMapping.Scanner_GrayScaleGreenAddr & 65535;
      break;
    case 2:
      num = (AddressMapping.Scanner_GrayScaleBlueAddr >>> 16) & 65535;
      num2 = AddressMapping.Scanner_GrayScaleBlueAddr & 65535;
      break;
    default:
      num = (AddressMapping.Scanner_GrayScaleRedAddr >>> 16) & 65535;
      num2 = AddressMapping.Scanner_GrayScaleRedAddr & 65535;
      break;
  }
  const req = new Request(data, bBroadcast, 'SetScannerGrayScale');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetScannerGrayScale = async function SetScannerGrayScale(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  data: number[] | Buffer,
  colorType: number,
): Promise<void> {
  const req = createSetScannerGrayScale(addr, portAddr, scanBoardAddr, bBroadcast, data, colorType);
  await this.connection.send(req);
};
Session.prototype.trySetScannerGrayScale = async function trySetScannerGrayScale(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  data: number[] | Buffer,
  colorType: number,
): Promise<ErrorType | null> {
  const req = createSetScannerGrayScale(addr, portAddr, scanBoardAddr, false, data, colorType);
  return (await this.connection.trySend(req))?.ack ?? null;
};
