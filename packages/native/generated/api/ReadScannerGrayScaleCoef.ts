import { Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    ReadScannerGrayScaleCoef(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      colorType?: number,
    ): Promise<Buffer>;
    tryReadScannerGrayScaleCoef(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      colorType?: number,
    ): Promise<Packet | null>;
  }
}
export default function createReadScannerGrayScaleCoef(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  colorType?: number,
): Request {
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
  const req = new Request(
    AddressMapping.ScannerGrayScaleBlueCoefOccupancy,
    'ReadScannerGrayScaleCoef',
  );
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.ReadScannerGrayScaleCoef = async function ReadScannerGrayScaleCoef(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  colorType?: number,
): Promise<Buffer> {
  const req = createReadScannerGrayScaleCoef(addr, portAddr, scanBoardAddr, colorType);
  return (await this.connection.send(req)).data;
};
Session.prototype.tryReadScannerGrayScaleCoef = async function tryReadScannerGrayScaleCoef(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  colorType?: number,
): Promise<Packet | null> {
  const req = createReadScannerGrayScaleCoef(addr, portAddr, scanBoardAddr, colorType);
  return this.connection.trySend(req);
};
