import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetScannerGrayScaleCoef(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      data: number[] | Buffer,
      colorType: number,
    ): Promise<void>;
    trySetScannerGrayScaleCoef(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      data: number[] | Buffer,
      colorType: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetScannerGrayScaleCoef<Broadcast extends boolean>(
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
      num = (AddressMapping.Scanner_GrayScaleRedCoefAddr >>> 16) & 65535;
      num2 = AddressMapping.Scanner_GrayScaleRedCoefAddr & 65535;
      break;
    case 1:
      num = (AddressMapping.Scanner_GrayScaleGreenCoefAddr >>> 16) & 65535;
      num2 = AddressMapping.Scanner_GrayScaleGreenCoefAddr & 65535;
      break;
    case 2:
      num = (AddressMapping.Scanner_GrayScaleBlueCoefAddr >>> 16) & 65535;
      num2 = AddressMapping.Scanner_GrayScaleBlueCoefAddr & 65535;
      break;
    default:
      num = (AddressMapping.Scanner_GrayScaleRedCoefAddr >>> 16) & 65535;
      num2 = AddressMapping.Scanner_GrayScaleRedCoefAddr & 65535;
      break;
  }
  const req = new Request(data, bBroadcast, 'SetScannerGrayScaleCoef');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetScannerGrayScaleCoef = async function SetScannerGrayScaleCoef(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  data: number[] | Buffer,
  colorType: number,
): Promise<void> {
  const req = createSetScannerGrayScaleCoef(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    data,
    colorType,
  );
  await this.connection.send(req);
};
Session.prototype.trySetScannerGrayScaleCoef = async function trySetScannerGrayScaleCoef(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  data: number[] | Buffer,
  colorType: number,
): Promise<ErrorType | null> {
  const req = createSetScannerGrayScaleCoef(addr, portAddr, scanBoardAddr, false, data, colorType);
  return (await this.connection.trySend(req))?.ack ?? null;
};
