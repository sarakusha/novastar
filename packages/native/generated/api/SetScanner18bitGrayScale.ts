import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetScanner18bitGrayScale(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      data: number[] | Buffer,
      colorType: number,
      isLow: boolean,
    ): Promise<void>;
    trySetScanner18bitGrayScale(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      data: number[] | Buffer,
      colorType: number,
      isLow: boolean,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetScanner18bitGrayScale<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  data: number[] | Buffer,
  colorType: number,
  isLow: boolean,
): Request<Broadcast> {
  let num: number;
  let num2: number;
  switch (colorType) {
    case 0:
      if (isLow) {
        num = (AddressMapping.Scanner_18lowGrayScaleRedAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_18lowGrayScaleRedAddr & 65535;
      } else {
        num = (AddressMapping.Scanner_18HighGrayScaleRedAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_18HighGrayScaleRedAddr & 65535;
      }
      break;
    case 1:
      if (isLow) {
        num = (AddressMapping.Scanner_18lowGrayScaleGreenAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_18lowGrayScaleGreenAddr & 65535;
      } else {
        num = (AddressMapping.Scanner_18HighGrayScaleGreenAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_18HighGrayScaleGreenAddr & 65535;
      }
      break;
    case 2:
      if (isLow) {
        num = (AddressMapping.Scanner_18lowGrayScaleBlueAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_18lowGrayScaleBlueAddr & 65535;
      } else {
        num = (AddressMapping.Scanner_18HighGrayScaleBlueAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_18HighGrayScaleBlueAddr & 65535;
      }
      break;
    default:
      num = (AddressMapping.Scanner_GrayScaleRedAddr >>> 16) & 65535;
      num2 = AddressMapping.Scanner_GrayScaleRedAddr & 65535;
      break;
  }
  const req = new Request(data, bBroadcast, 'SetScanner18bitGrayScale');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetScanner18bitGrayScale = async function SetScanner18bitGrayScale(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  data: number[] | Buffer,
  colorType: number,
  isLow: boolean,
): Promise<void> {
  const req = createSetScanner18bitGrayScale(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    data,
    colorType,
    isLow,
  );
  await this.connection.send(req);
};
Session.prototype.trySetScanner18bitGrayScale = async function trySetScanner18bitGrayScale(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  data: number[] | Buffer,
  colorType: number,
  isLow: boolean,
): Promise<ErrorType | null> {
  const req = createSetScanner18bitGrayScale(
    addr,
    portAddr,
    scanBoardAddr,
    false,
    data,
    colorType,
    isLow,
  );
  return (await this.connection.trySend(req))?.ack ?? null;
};
