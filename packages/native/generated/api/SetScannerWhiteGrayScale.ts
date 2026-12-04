import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetScannerWhiteGrayScale(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      data: number[] | Buffer,
      colorType: number,
    ): Promise<void>;
    trySetScannerWhiteGrayScale(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      data: number[] | Buffer,
      colorType: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetScannerWhiteGrayScale<Broadcast extends boolean>(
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
      num = (AddressMapping.Scanner_WhiteGrayScaleRedAddr >>> 16) & 65535;
      num2 = AddressMapping.Scanner_WhiteGrayScaleRedAddr & 65535;
      break;
    case 1:
      num = (AddressMapping.Scanner_WhiteGrayScaleGreenAddr >>> 16) & 65535;
      num2 = AddressMapping.Scanner_WhiteGrayScaleGreenAddr & 65535;
      break;
    case 2:
      num = (AddressMapping.Scanner_WhiteGrayScaleBlueAddr >>> 16) & 65535;
      num2 = AddressMapping.Scanner_WhiteGrayScaleBlueAddr & 65535;
      break;
    default:
      num = (AddressMapping.Scanner_WhiteGrayScaleRedAddr >>> 16) & 65535;
      num2 = AddressMapping.Scanner_WhiteGrayScaleRedAddr & 65535;
      break;
  }
  const req = new Request(data, bBroadcast, 'SetScannerWhiteGrayScale');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetScannerWhiteGrayScale = async function SetScannerWhiteGrayScale(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  data: number[] | Buffer,
  colorType: number,
): Promise<void> {
  const req = createSetScannerWhiteGrayScale(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    data,
    colorType,
  );
  await this.connection.send(req);
};
Session.prototype.trySetScannerWhiteGrayScale = async function trySetScannerWhiteGrayScale(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  data: number[] | Buffer,
  colorType: number,
): Promise<ErrorType | null> {
  const req = createSetScannerWhiteGrayScale(addr, portAddr, scanBoardAddr, false, data, colorType);
  return (await this.connection.trySend(req))?.ack ?? null;
};
