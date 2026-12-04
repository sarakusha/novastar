import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetDataGroupSequence(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      dataGroupSequence: number[] | Buffer,
    ): Promise<void>;
    trySetDataGroupSequence(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      dataGroupSequence: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetDataGroupSequence<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  dataGroupSequence: number[] | Buffer,
): Request<Broadcast> {
  if (dataGroupSequence === null) {
    throw new RangeError('Invalid request arguments');
  }
  let array: Buffer | null = Buffer.alloc(AddressMapping.DataGroupSequenceOccupancy);
  for (
    let i = 0;
    i < array.length && dataGroupSequence.length > (((Math.imul(2, i) | 0) + 1) | 0);
    i++
  ) {
    array.writeUInt8(
      ((setterPayload.at(dataGroupSequence, Math.imul(2, i) | 0) +
        (setterPayload.at(dataGroupSequence, ((Math.imul(2, i) | 0) + 1) | 0) << 4)) |
        0) &
        255 &
        255,
      i,
    );
  }
  let num: number = (AddressMapping.DataGroupSequenceAddr >>> 16) & 65535;
  let num2: number = AddressMapping.DataGroupSequenceAddr & 65535;
  if (array.length !== AddressMapping.DataGroupSequenceOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetDataGroupSequence');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetDataGroupSequence = async function SetDataGroupSequence(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  dataGroupSequence: number[] | Buffer,
): Promise<void> {
  const req = createSetDataGroupSequence(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    dataGroupSequence,
  );
  await this.connection.send(req);
};
Session.prototype.trySetDataGroupSequence = async function trySetDataGroupSequence(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  dataGroupSequence: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetDataGroupSequence(addr, portAddr, scanBoardAddr, false, dataGroupSequence);
  return (await this.connection.trySend(req))?.ack ?? null;
};
