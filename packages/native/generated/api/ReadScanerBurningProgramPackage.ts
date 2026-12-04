import { Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import { BurrnPackTypeEnum } from '../BurrnPackType';
declare module '@novastar/codec' {
  interface API {
    ReadScanerBurningProgramPackage(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      readLength: number,
      burrnPackType?: BurrnPackTypeEnum,
    ): Promise<Buffer>;
    tryReadScanerBurningProgramPackage(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      readLength: number,
      burrnPackType?: BurrnPackTypeEnum,
    ): Promise<Packet | null>;
  }
}
export default function createReadScanerBurningProgramPackage(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  readLength: number,
  burrnPackType?: BurrnPackTypeEnum,
): Request {
  let num: number = 0;
  let num2: number = 0;
  switch (burrnPackType) {
    case BurrnPackTypeEnum.FPGA:
      num = (AddressMapping.BurningProgramFPGAPackageAddr >>> 16) & 65535;
      num2 = AddressMapping.BurningProgramFPGAPackageAddr & 65535;
      break;
    case BurrnPackTypeEnum.MCU:
      num = (AddressMapping.BurningProgramMCUPackageAddr >>> 16) & 65535;
      num2 = AddressMapping.BurningProgramMCUPackageAddr & 65535;
      break;
  }
  const req = new Request(readLength, 'ReadScanerBurningProgramPackage');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.ReadScanerBurningProgramPackage = async function ReadScanerBurningProgramPackage(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  readLength: number,
  burrnPackType?: BurrnPackTypeEnum,
): Promise<Buffer> {
  const req = createReadScanerBurningProgramPackage(
    addr,
    portAddr,
    scanBoardAddr,
    readLength,
    burrnPackType,
  );
  return (await this.connection.send(req)).data;
};
Session.prototype.tryReadScanerBurningProgramPackage =
  async function tryReadScanerBurningProgramPackage(
    this: Session,
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
    burrnPackType?: BurrnPackTypeEnum,
  ): Promise<Packet | null> {
    const req = createReadScanerBurningProgramPackage(
      addr,
      portAddr,
      scanBoardAddr,
      readLength,
      burrnPackType,
    );
    return this.connection.trySend(req);
  };
