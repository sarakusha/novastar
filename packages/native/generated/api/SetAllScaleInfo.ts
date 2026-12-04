import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetAllScaleInfo(
      addr: number,
      bBroadcast: boolean,
      isEnableScale: boolean,
      colScalePar: number,
      endColScalePos: number,
      rowScalePar: number,
      endRowScalePos: number,
    ): Promise<void>;
    trySetAllScaleInfo(
      addr: number,
      isEnableScale: boolean,
      colScalePar: number,
      endColScalePos: number,
      rowScalePar: number,
      endRowScalePos: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetAllScaleInfo<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
  isEnableScale: boolean,
  colScalePar: number,
  endColScalePos: number,
  rowScalePar: number,
  endRowScalePos: number,
): Request<Broadcast> {
  let array: Buffer | null = Buffer.alloc(AddressMapping.AllScaleInfoOccupancy);
  if (isEnableScale) {
    array.writeUInt8(88 & 255, 0);
  } else {
    array.writeUInt8(255 & 255, 0);
  }
  let bytes: Buffer | null;
  bytes = setterPayload.patchInteger(AddressMapping.ColScaleParAOccupancy, colScalePar);
  let destinationIndex: number =
    ((AddressMapping.ColScaleParaAddr - AddressMapping.AllScaleInfoAddr) >>> 0) | 0;
  setterPayload.copy(bytes, 0, array, destinationIndex, AddressMapping.ColScaleParAOccupancy);
  bytes = setterPayload.patchInteger(AddressMapping.EndColScalePosOccupancy, endColScalePos);
  destinationIndex =
    ((AddressMapping.EndColScalePosAddr - AddressMapping.AllScaleInfoAddr) >>> 0) | 0;
  setterPayload.copy(bytes, 0, array, destinationIndex, AddressMapping.EndColScalePosOccupancy);
  bytes = setterPayload.patchInteger(AddressMapping.RowScaleParAOccupancy, rowScalePar);
  destinationIndex =
    ((AddressMapping.RowScaleParaAddr - AddressMapping.AllScaleInfoAddr) >>> 0) | 0;
  setterPayload.copy(bytes, 0, array, destinationIndex, AddressMapping.RowScaleParAOccupancy);
  bytes = setterPayload.patchInteger(AddressMapping.EndRowScalePosOccupancy, endRowScalePos);
  destinationIndex =
    ((AddressMapping.EndRowScalePosAddr - AddressMapping.AllScaleInfoAddr) >>> 0) | 0;
  setterPayload.copy(bytes, 0, array, destinationIndex, AddressMapping.EndRowScalePosOccupancy);
  let num: number = (AddressMapping.AllScaleInfoAddr >>> 16) & 65535;
  let num2: number = AddressMapping.AllScaleInfoAddr & 65535;
  if (array.length !== AddressMapping.AllScaleInfoOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetAllScaleInfo');
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetAllScaleInfo = async function SetAllScaleInfo(
  this: Session,
  addr: number,
  bBroadcast: boolean,
  isEnableScale: boolean,
  colScalePar: number,
  endColScalePos: number,
  rowScalePar: number,
  endRowScalePos: number,
): Promise<void> {
  const req = createSetAllScaleInfo(
    addr,
    bBroadcast,
    isEnableScale,
    colScalePar,
    endColScalePos,
    rowScalePar,
    endRowScalePos,
  );
  await this.connection.send(req);
};
Session.prototype.trySetAllScaleInfo = async function trySetAllScaleInfo(
  this: Session,
  addr: number,
  isEnableScale: boolean,
  colScalePar: number,
  endColScalePos: number,
  rowScalePar: number,
  endRowScalePos: number,
): Promise<ErrorType | null> {
  const req = createSetAllScaleInfo(
    addr,
    false,
    isEnableScale,
    colScalePar,
    endColScalePos,
    rowScalePar,
    endRowScalePos,
  );
  return (await this.connection.trySend(req))?.ack ?? null;
};
