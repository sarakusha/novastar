import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetSender_HWProgramBrightInfo(
      addr: number,
      bBroadcast: boolean,
      validTime: Array<Date>,
      validPortList: Array<Array<number>>,
      validGlobalBright: Array<number>,
      validRedBright: Array<number>,
      validGreenBright: Array<number>,
      validBlueBright: Array<number>,
      validVRedBright: Array<number>,
    ): Promise<void>;
    trySetSender_HWProgramBrightInfo(
      addr: number,
      validTime: Array<Date>,
      validPortList: Array<Array<number>>,
      validGlobalBright: Array<number>,
      validRedBright: Array<number>,
      validGreenBright: Array<number>,
      validBlueBright: Array<number>,
      validVRedBright: Array<number>,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetSender_HWProgramBrightInfo<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
  validTime: Array<Date>,
  validPortList: Array<Array<number>>,
  validGlobalBright: Array<number>,
  validRedBright: Array<number>,
  validGreenBright: Array<number>,
  validBlueBright: Array<number>,
  validVRedBright: Array<number>,
): Request<Broadcast> {
  let array: Buffer | null = Buffer.alloc(AddressMapping.Sender_HWProgramBrightInfoccupancy);
  let num: number;
  num =
    ((AddressMapping.Sender_CtrlTimeArrayAddr - AddressMapping.Sender_HWProgramBrightInfoAddr) >>>
      0) |
    0;
  for (let i = 0; i < validTime.length; i++) {
    array.writeUInt8(
      (($data1: number) => ((((($data1 / 10) | 0) << 4) + (($data1 % 10) | 0)) | 0) & 255)(
        setterPayload.at(validTime, i).getHours(),
      ) & 255,
      (num + i) | 0,
    );
    array.writeUInt8(
      (($data2: number) => ((((($data2 / 10) | 0) << 4) + (($data2 % 10) | 0)) | 0) & 255)(
        setterPayload.at(validTime, i).getMinutes(),
      ) & 255,
      (((num + i) | 0) + AddressMapping.Sender_CtrlInfoMaxSegementCnt) | 0,
    );
    array.writeUInt8(
      (($data3: number) => ((((($data3 / 10) | 0) << 4) + (($data3 % 10) | 0)) | 0) & 255)(
        setterPayload.at(validTime, i).getSeconds(),
      ) & 255,
      (((num + i) | 0) + (Math.imul(AddressMapping.Sender_CtrlInfoMaxSegementCnt, 2) | 0)) | 0,
    );
  }
  for (let j = validTime.length; j < AddressMapping.Sender_CtrlInfoMaxSegementCnt; j++) {
    array.writeUInt8(255 & 255, (num + j) | 0);
    array.writeUInt8(
      255 & 255,
      (((num + j) | 0) + AddressMapping.Sender_CtrlInfoMaxSegementCnt) | 0,
    );
    array.writeUInt8(
      255 & 255,
      (((num + j) | 0) + (Math.imul(AddressMapping.Sender_CtrlInfoMaxSegementCnt, 2) | 0)) | 0,
    );
  }
  num =
    ((AddressMapping.Sender_CtrlPortArrayAddr - AddressMapping.Sender_HWProgramBrightInfoAddr) >>>
      0) |
    0;
  let b: number;
  for (let k = 0; k < validPortList.length; k++) {
    b = 0;
    if (setterPayload.at(validPortList, k) !== null) {
      for (let l = 0; l < setterPayload.at(validPortList, k).length; l++) {
        b =
          (b | (Math.pow(2, setterPayload.at(setterPayload.at(validPortList, k), l) | 0) & 255)) &
          255;
      }
    }
    array.writeUInt8(b & 255, (num + k) | 0);
  }
  for (let m = validPortList.length; m < AddressMapping.Sender_CtrlPortArrayOccupancy; m++) {
    array.writeUInt8(0 & 255, (num + m) | 0);
  }
  num =
    ((AddressMapping.Sender_GlobalBrightnessArrayAddr -
      AddressMapping.Sender_HWProgramBrightInfoAddr) >>>
      0) |
    0;
  for (let n = 0; n < validGlobalBright.length; n++) {
    array.writeUInt8(setterPayload.at(validGlobalBright, n) & 255, (num + n) | 0);
  }
  for (
    let num2 = validGlobalBright.length;
    num2 < AddressMapping.Sender_GlobalBrightnessArrayOccupancy;
    num2++
  ) {
    array.writeUInt8(255 & 255, (num + num2) | 0);
  }
  num =
    ((AddressMapping.Sender_RedBrightnessArrayAddr -
      AddressMapping.Sender_HWProgramBrightInfoAddr) >>>
      0) |
    0;
  for (let num3 = 0; num3 < validRedBright.length; num3++) {
    array.writeUInt8(setterPayload.at(validRedBright, num3) & 255, (num + num3) | 0);
  }
  for (
    let num4 = validRedBright.length;
    num4 < AddressMapping.Sender_RedBrightnessArrayOccupancy;
    num4++
  ) {
    array.writeUInt8(255 & 255, (num + num4) | 0);
  }
  num =
    ((AddressMapping.Sender_GreenBrightnessArrayAddr -
      AddressMapping.Sender_HWProgramBrightInfoAddr) >>>
      0) |
    0;
  for (let num5 = 0; num5 < validGreenBright.length; num5++) {
    array.writeUInt8(setterPayload.at(validGreenBright, num5) & 255, (num + num5) | 0);
  }
  for (
    let num6 = validGreenBright.length;
    num6 < AddressMapping.Sender_GreenBrightnessArrayOccupancy;
    num6++
  ) {
    array.writeUInt8(255 & 255, (num + num6) | 0);
  }
  num =
    ((AddressMapping.Sender_BlueBrightnessArrayAddr -
      AddressMapping.Sender_HWProgramBrightInfoAddr) >>>
      0) |
    0;
  for (let num7 = 0; num7 < validBlueBright.length; num7++) {
    array.writeUInt8(setterPayload.at(validBlueBright, num7) & 255, (num + num7) | 0);
  }
  for (
    let num8 = validBlueBright.length;
    num8 < AddressMapping.Sender_BlueBrightnessArrayOccupancy;
    num8++
  ) {
    array.writeUInt8(255 & 255, (num + num8) | 0);
  }
  num =
    ((AddressMapping.Sender_VRedBrightnessArrayAddr -
      AddressMapping.Sender_HWProgramBrightInfoAddr) >>>
      0) |
    0;
  for (let num9 = 0; num9 < validVRedBright.length; num9++) {
    array.writeUInt8(setterPayload.at(validVRedBright, num9) & 255, (num + num9) | 0);
  }
  for (
    let num10 = validVRedBright.length;
    num10 < AddressMapping.Sender_VRedBrightnessArrayOccupancy;
    num10++
  ) {
    array.writeUInt8(255 & 255, (num + num10) | 0);
  }
  let num11: number = (AddressMapping.Sender_HWProgramBrightInfoAddr >>> 16) & 65535;
  let num12: number = AddressMapping.Sender_HWProgramBrightInfoAddr & 65535;
  if (array.length !== AddressMapping.Sender_HWProgramBrightInfoccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetSender_HWProgramBrightInfo');
  req.destination = addr;
  req.address = num11 * 65536 + num12;
  return req;
}
Session.prototype.SetSender_HWProgramBrightInfo = async function SetSender_HWProgramBrightInfo(
  this: Session,
  addr: number,
  bBroadcast: boolean,
  validTime: Array<Date>,
  validPortList: Array<Array<number>>,
  validGlobalBright: Array<number>,
  validRedBright: Array<number>,
  validGreenBright: Array<number>,
  validBlueBright: Array<number>,
  validVRedBright: Array<number>,
): Promise<void> {
  const req = createSetSender_HWProgramBrightInfo(
    addr,
    bBroadcast,
    validTime,
    validPortList,
    validGlobalBright,
    validRedBright,
    validGreenBright,
    validBlueBright,
    validVRedBright,
  );
  await this.connection.send(req);
};
Session.prototype.trySetSender_HWProgramBrightInfo =
  async function trySetSender_HWProgramBrightInfo(
    this: Session,
    addr: number,
    validTime: Array<Date>,
    validPortList: Array<Array<number>>,
    validGlobalBright: Array<number>,
    validRedBright: Array<number>,
    validGreenBright: Array<number>,
    validBlueBright: Array<number>,
    validVRedBright: Array<number>,
  ): Promise<ErrorType | null> {
    const req = createSetSender_HWProgramBrightInfo(
      addr,
      false,
      validTime,
      validPortList,
      validGlobalBright,
      validRedBright,
      validGreenBright,
      validBlueBright,
      validVRedBright,
    );
    return (await this.connection.trySend(req))?.ack ?? null;
  };
