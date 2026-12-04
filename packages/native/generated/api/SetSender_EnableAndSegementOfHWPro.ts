import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetSender_EnableAndSegementOfHWPro(
      addr: number,
      bBroadcast: boolean,
      isEnableProgram: boolean,
      isEnablePartBright: boolean,
      isEnableGamma: boolean,
      isEnableGain: boolean,
      validSegement: number,
    ): Promise<void>;
    trySetSender_EnableAndSegementOfHWPro(
      addr: number,
      isEnableProgram: boolean,
      isEnablePartBright: boolean,
      isEnableGamma: boolean,
      isEnableGain: boolean,
      validSegement: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetSender_EnableAndSegementOfHWPro<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
  isEnableProgram: boolean,
  isEnablePartBright: boolean,
  isEnableGamma: boolean,
  isEnableGain: boolean,
  validSegement: number,
): Request<Broadcast> {
  let array: Buffer | null = Buffer.alloc(AddressMapping.Sender_EnableAndSegemntOccupancy);
  let num: number =
    ((AddressMapping.Sender_EnableProgramBrightAddr -
      AddressMapping.Sender_EnableAndSegemntAddr) >>>
      0) |
    0;
  array.writeUInt8((isEnableProgram ? 91 : 255) & 255 & 255, num);
  num =
    ((AddressMapping.Sender_EnablePartOfBrightAddr - AddressMapping.Sender_EnableAndSegemntAddr) >>>
      0) |
    0;
  array.writeUInt8((isEnablePartBright ? 91 : 255) & 255 & 255, num);
  num =
    ((AddressMapping.Sender_EnableGammaAddr - AddressMapping.Sender_EnableAndSegemntAddr) >>> 0) |
    0;
  array.writeUInt8((isEnableGamma ? 91 : 255) & 255 & 255, num);
  num =
    ((AddressMapping.Sender_EnableGainAddr - AddressMapping.Sender_EnableAndSegemntAddr) >>> 0) | 0;
  array.writeUInt8((isEnableGain ? 91 : 255) & 255 & 255, num);
  let bytes: Buffer | null;
  bytes = setterPayload.patchInteger(
    AddressMapping.Sender_BrightSegemntCntOccupancy,
    validSegement,
  );
  num =
    ((AddressMapping.Sender_BrightSegemntCntAddr - AddressMapping.Sender_EnableAndSegemntAddr) >>>
      0) |
    0;
  setterPayload.copy(bytes, 0, array, num, AddressMapping.Sender_BrightSegemntCntOccupancy);
  let num2: number = (AddressMapping.Sender_EnableAndSegemntAddr >>> 16) & 65535;
  let num3: number = AddressMapping.Sender_EnableAndSegemntAddr & 65535;
  if (array.length !== AddressMapping.Sender_EnableAndSegemntOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetSender_EnableAndSegementOfHWPro');
  req.destination = addr;
  req.address = num2 * 65536 + num3;
  return req;
}
Session.prototype.SetSender_EnableAndSegementOfHWPro =
  async function SetSender_EnableAndSegementOfHWPro(
    this: Session,
    addr: number,
    bBroadcast: boolean,
    isEnableProgram: boolean,
    isEnablePartBright: boolean,
    isEnableGamma: boolean,
    isEnableGain: boolean,
    validSegement: number,
  ): Promise<void> {
    const req = createSetSender_EnableAndSegementOfHWPro(
      addr,
      bBroadcast,
      isEnableProgram,
      isEnablePartBright,
      isEnableGamma,
      isEnableGain,
      validSegement,
    );
    await this.connection.send(req);
  };
Session.prototype.trySetSender_EnableAndSegementOfHWPro =
  async function trySetSender_EnableAndSegementOfHWPro(
    this: Session,
    addr: number,
    isEnableProgram: boolean,
    isEnablePartBright: boolean,
    isEnableGamma: boolean,
    isEnableGain: boolean,
    validSegement: number,
  ): Promise<ErrorType | null> {
    const req = createSetSender_EnableAndSegementOfHWPro(
      addr,
      false,
      isEnableProgram,
      isEnablePartBright,
      isEnableGamma,
      isEnableGain,
      validSegement,
    );
    return (await this.connection.trySend(req))?.ack ?? null;
  };
