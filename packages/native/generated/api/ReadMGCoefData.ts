import { Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    ReadMGCoefData(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      rgbType?: number,
    ): Promise<Buffer>;
    tryReadMGCoefData(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      rgbType?: number,
    ): Promise<Packet | null>;
  }
}
export default function createReadMGCoefData(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  rgbType?: number,
): Request {
  let num: number = (AddressMapping.MagicGrayLutAddr >>> 16) & 65535;
  let num2: number = AddressMapping.MagicGrayLutAddr & 65535;
  let num3: number = 256;
  switch (rgbType) {
    case 1:
      num = (AddressMapping.MagicGrayLut1Addr >>> 16) & 65535;
      num2 = AddressMapping.MagicGrayLut1Addr & 65535;
      num3 = 6144;
      break;
    case 2:
      num = (AddressMapping.MagicGrayLut2Addr >>> 16) & 65535;
      num2 = AddressMapping.MagicGrayLut2Addr & 65535;
      num3 = 7680;
      break;
  }
  const req = new Request(num3, 'ReadMGCoefData');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.ReadMGCoefData = async function ReadMGCoefData(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  rgbType?: number,
): Promise<Buffer> {
  const req = createReadMGCoefData(addr, portAddr, scanBoardAddr, rgbType);
  return (await this.connection.send(req)).data;
};
Session.prototype.tryReadMGCoefData = async function tryReadMGCoefData(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  rgbType?: number,
): Promise<Packet | null> {
  const req = createReadMGCoefData(addr, portAddr, scanBoardAddr, rgbType);
  return this.connection.trySend(req);
};
