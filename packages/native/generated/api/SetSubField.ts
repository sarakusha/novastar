import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetSubField(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      partNumPerRef: number,
      subFields: number[] | Buffer,
    ): Promise<void>;
    trySetSubField(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      partNumPerRef: number,
      subFields: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetSubField<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  partNumPerRef: number,
  subFields: number[] | Buffer,
): Request<Broadcast> {
  let num: number =
    (AddressMapping.PartNumPerRefOccupancy +
      (Math.imul(AddressMapping.SubFieldNum, AddressMapping.SubFieldOccupancy) | 0)) |
    0;
  let array: Buffer | null = Buffer.alloc(num);
  let bytes = setterPayload.patchInteger(AddressMapping.PartNumPerRefOccupancy, partNumPerRef);
  setterPayload.copy(bytes, 0, array, 0, AddressMapping.PartNumPerRefOccupancy);
  setterPayload.copy(
    subFields,
    0,
    array,
    AddressMapping.PartNumPerRefOccupancy,
    Math.imul(AddressMapping.SubFieldNum, AddressMapping.SubFieldOccupancy) | 0,
  );
  let num2: number = (AddressMapping.PartNumPerRefAddr >>> 16) & 65535;
  let num3: number = AddressMapping.PartNumPerRefAddr & 65535;
  if (array.length !== num) throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetSubField');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num2 * 65536 + num3;
  return req;
}
Session.prototype.SetSubField = async function SetSubField(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  partNumPerRef: number,
  subFields: number[] | Buffer,
): Promise<void> {
  const req = createSetSubField(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    partNumPerRef,
    subFields,
  );
  await this.connection.send(req);
};
Session.prototype.trySetSubField = async function trySetSubField(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  partNumPerRef: number,
  subFields: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetSubField(addr, portAddr, scanBoardAddr, false, partNumPerRef, subFields);
  return (await this.connection.trySend(req))?.ack ?? null;
};
