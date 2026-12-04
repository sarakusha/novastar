import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetScanner18bitWhiteGrayScale(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      data: number[] | Buffer,
      colorType: number,
      isLow: boolean,
    ): Promise<void>;
    trySetScanner18bitWhiteGrayScale(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      data: number[] | Buffer,
      colorType: number,
      isLow: boolean,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetScanner18bitWhiteGrayScale<Broadcast extends boolean>(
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
        num = (AddressMapping.Scanner_18lowGrayScale22RedAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_18lowGrayScale22RedAddr & 65535;
      } else {
        num = (AddressMapping.Scanner_18HighGrayScale22RedAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_18HighGrayScale22RedAddr & 65535;
      }
      break;
    case 1:
      if (isLow) {
        num = (AddressMapping.Scanner_18lowGrayScale22GreenAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_18lowGrayScale22GreenAddr & 65535;
      } else {
        num = (AddressMapping.Scanner_18HighGrayScale22GreenAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_18HighGrayScale22GreenAddr & 65535;
      }
      break;
    case 2:
      if (isLow) {
        num = (AddressMapping.Scanner_18lowGrayScale22BlueAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_18lowGrayScale22BlueAddr & 65535;
      } else {
        num = (AddressMapping.Scanner_18HighGrayScale22BlueAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_18HighGrayScale22BlueAddr & 65535;
      }
      break;
    default:
      num = (AddressMapping.Scanner_18lowGrayScale22RedAddr >>> 16) & 65535;
      num2 = AddressMapping.Scanner_18lowGrayScale22RedAddr & 65535;
      break;
  }
  const req = new Request(data, bBroadcast, 'SetScanner18bitWhiteGrayScale');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetScanner18bitWhiteGrayScale = async function SetScanner18bitWhiteGrayScale(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  data: number[] | Buffer,
  colorType: number,
  isLow: boolean,
): Promise<void> {
  const req = createSetScanner18bitWhiteGrayScale(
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
Session.prototype.trySetScanner18bitWhiteGrayScale =
  async function trySetScanner18bitWhiteGrayScale(
    this: Session,
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    data: number[] | Buffer,
    colorType: number,
    isLow: boolean,
  ): Promise<ErrorType | null> {
    const req = createSetScanner18bitWhiteGrayScale(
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
