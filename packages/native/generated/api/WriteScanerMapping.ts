import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    WriteScanerMapping(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      isOpen: boolean,
    ): Promise<void>;
    tryWriteScanerMapping(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      isOpen: boolean,
    ): Promise<ErrorType | null>;
  }
}
export default function createWriteScanerMapping<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  isOpen: boolean,
): Request<Broadcast> {
  let array: Buffer | null;
  array = !isOpen ? Buffer.from([1]) : Buffer.from([5]);
  let num: number = (AddressMapping.ScannerMappingAddr >>> 16) & 65535;
  let num2: number = AddressMapping.ScannerMappingAddr & 65535;
  if (array.length !== AddressMapping.ScannerMappingOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'WriteScanerMapping');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.WriteScanerMapping = async function WriteScanerMapping(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  isOpen: boolean,
): Promise<void> {
  const req = createWriteScanerMapping(addr, portAddr, scanBoardAddr, bBroadcast, isOpen);
  await this.connection.send(req);
};
Session.prototype.tryWriteScanerMapping = async function tryWriteScanerMapping(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  isOpen: boolean,
): Promise<ErrorType | null> {
  const req = createWriteScanerMapping(addr, portAddr, scanBoardAddr, false, isOpen);
  return (await this.connection.trySend(req))?.ack ?? null;
};
