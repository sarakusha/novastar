import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetSender_HWProgramAllCtrlInfo(
      addr: number,
      bBroadcast: boolean,
      validTime: Array<Date>,
      validPortList: Array<Array<number>>,
      validGlobalBright: Array<number>,
      validRedBright: Array<number>,
      validGreenBright: Array<number>,
      validBlueBright: Array<number>,
      validVRedBright: Array<number>,
      validGamma: Array<number>,
      validRedGain: Array<number>,
      validGreenGain: Array<number>,
      validBlueGain: Array<number>,
      validVRedGain: Array<number>,
    ): Promise<void>;
    trySetSender_HWProgramAllCtrlInfo(
      addr: number,
      validTime: Array<Date>,
      validPortList: Array<Array<number>>,
      validGlobalBright: Array<number>,
      validRedBright: Array<number>,
      validGreenBright: Array<number>,
      validBlueBright: Array<number>,
      validVRedBright: Array<number>,
      validGamma: Array<number>,
      validRedGain: Array<number>,
      validGreenGain: Array<number>,
      validBlueGain: Array<number>,
      validVRedGain: Array<number>,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetSender_HWProgramAllCtrlInfo<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
  validTime: Array<Date>,
  validPortList: Array<Array<number>>,
  validGlobalBright: Array<number>,
  validRedBright: Array<number>,
  validGreenBright: Array<number>,
  validBlueBright: Array<number>,
  validVRedBright: Array<number>,
  validGamma: Array<number>,
  validRedGain: Array<number>,
  validGreenGain: Array<number>,
  validBlueGain: Array<number>,
  validVRedGain: Array<number>,
): Request<Broadcast> {
  let array: Buffer | null = Buffer.alloc(AddressMapping.Sender_HWProgramAllCtrlInfoccupancy);
  let num: number;
  let bytes: Buffer | null;
  num =
    ((AddressMapping.Sender_CtrlTimeArrayAddr - AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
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
    ((AddressMapping.Sender_CtrlPortArrayAddr - AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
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
      AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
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
      AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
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
      AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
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
      AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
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
      AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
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
  num =
    ((AddressMapping.Sender_GammaArrayAddr - AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
      0) |
    0;
  for (let num11 = 0; num11 < validGamma.length; num11++) {
    array.writeUInt8(setterPayload.at(validGamma, num11) & 255, (num + num11) | 0);
  }
  for (let num12 = validGamma.length; num12 < AddressMapping.Sender_GammaArrayOccupancy; num12++) {
    array.writeUInt8(255 & 255, (num + num12) | 0);
  }
  num =
    ((AddressMapping.Sender_RedGainArrayAddr - AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
      0) |
    0;
  for (let num13 = 0; num13 < validRedGain.length; num13++) {
    bytes = setterPayload.patchInteger(
      AddressMapping.Sender_RedGainValueOccupancy,
      setterPayload.at(validRedGain, num13),
    );
    setterPayload.copy(
      bytes,
      0,
      array,
      (num + (Math.imul(num13, AddressMapping.Sender_RedGainValueOccupancy) | 0)) | 0,
      AddressMapping.Sender_RedGainValueOccupancy,
    );
  }
  for (
    let num14 = Math.imul(validRedGain.length, AddressMapping.Sender_RedGainValueOccupancy) | 0;
    num14 < AddressMapping.Sender_RedGainArrayOccupancy;
    num14++
  ) {
    array.writeUInt8(255 & 255, (num + num14) | 0);
  }
  num =
    ((AddressMapping.Sender_GreenGainArrayAddr - AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
      0) |
    0;
  for (let num15 = 0; num15 < validGreenGain.length; num15++) {
    bytes = setterPayload.patchInteger(
      AddressMapping.Sender_GreenGainValueOccupancy,
      setterPayload.at(validRedGain, num15),
    );
    setterPayload.copy(
      bytes,
      0,
      array,
      (num + (Math.imul(num15, AddressMapping.Sender_GreenGainValueOccupancy) | 0)) | 0,
      AddressMapping.Sender_GreenGainValueOccupancy,
    );
  }
  for (
    let num16 = Math.imul(validGreenGain.length, AddressMapping.Sender_GreenGainValueOccupancy) | 0;
    num16 < AddressMapping.Sender_GreenGainArrayOccupancy;
    num16++
  ) {
    array.writeUInt8(255 & 255, (num + num16) | 0);
  }
  num =
    ((AddressMapping.Sender_BlueGainArrayAddr - AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
      0) |
    0;
  for (let num17 = 0; num17 < validBlueGain.length; num17++) {
    bytes = setterPayload.patchInteger(
      AddressMapping.Sender_BlueGainValueOccupancy,
      setterPayload.at(validBlueGain, num17),
    );
    setterPayload.copy(
      bytes,
      0,
      array,
      (num + (Math.imul(num17, AddressMapping.Sender_BlueGainValueOccupancy) | 0)) | 0,
      AddressMapping.Sender_GreenGainValueOccupancy,
    );
  }
  for (
    let num18 = Math.imul(validBlueGain.length, AddressMapping.Sender_BlueGainValueOccupancy) | 0;
    num18 < AddressMapping.Sender_BlueGainArrayOccupancy;
    num18++
  ) {
    array.writeUInt8(255 & 255, (num + num18) | 0);
  }
  num =
    ((AddressMapping.Sender_VRedGainArrayAddr - AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
      0) |
    0;
  for (let num19 = 0; num19 < validVRedGain.length; num19++) {
    bytes = setterPayload.patchInteger(
      AddressMapping.Sender_VRedGainValueOccupancy,
      setterPayload.at(validVRedGain, num19),
    );
    setterPayload.copy(
      bytes,
      0,
      array,
      (num + (Math.imul(num19, AddressMapping.Sender_VRedGainValueOccupancy) | 0)) | 0,
      AddressMapping.Sender_GreenGainValueOccupancy,
    );
  }
  for (
    let num20 = Math.imul(validVRedGain.length, AddressMapping.Sender_VRedGainValueOccupancy) | 0;
    num20 < AddressMapping.Sender_VRedGainArrayOccupancy;
    num20++
  ) {
    array.writeUInt8(255 & 255, (num + num20) | 0);
  }
  let num21: number = (AddressMapping.Sender_HWProgramAllCtrlInfoAddr >>> 16) & 65535;
  let num22: number = AddressMapping.Sender_HWProgramAllCtrlInfoAddr & 65535;
  if (array.length !== AddressMapping.Sender_HWProgramAllCtrlInfoccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetSender_HWProgramAllCtrlInfo');
  req.destination = addr;
  req.address = num21 * 65536 + num22;
  return req;
}
Session.prototype.SetSender_HWProgramAllCtrlInfo = async function SetSender_HWProgramAllCtrlInfo(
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
  validGamma: Array<number>,
  validRedGain: Array<number>,
  validGreenGain: Array<number>,
  validBlueGain: Array<number>,
  validVRedGain: Array<number>,
): Promise<void> {
  const req = createSetSender_HWProgramAllCtrlInfo(
    addr,
    bBroadcast,
    validTime,
    validPortList,
    validGlobalBright,
    validRedBright,
    validGreenBright,
    validBlueBright,
    validVRedBright,
    validGamma,
    validRedGain,
    validGreenGain,
    validBlueGain,
    validVRedGain,
  );
  await this.connection.send(req);
};
Session.prototype.trySetSender_HWProgramAllCtrlInfo =
  async function trySetSender_HWProgramAllCtrlInfo(
    this: Session,
    addr: number,
    validTime: Array<Date>,
    validPortList: Array<Array<number>>,
    validGlobalBright: Array<number>,
    validRedBright: Array<number>,
    validGreenBright: Array<number>,
    validBlueBright: Array<number>,
    validVRedBright: Array<number>,
    validGamma: Array<number>,
    validRedGain: Array<number>,
    validGreenGain: Array<number>,
    validBlueGain: Array<number>,
    validVRedGain: Array<number>,
  ): Promise<ErrorType | null> {
    const req = createSetSender_HWProgramAllCtrlInfo(
      addr,
      false,
      validTime,
      validPortList,
      validGlobalBright,
      validRedBright,
      validGreenBright,
      validBlueBright,
      validVRedBright,
      validGamma,
      validRedGain,
      validGreenGain,
      validBlueGain,
      validVRedGain,
    );
    return (await this.connection.trySend(req))?.ack ?? null;
  };
