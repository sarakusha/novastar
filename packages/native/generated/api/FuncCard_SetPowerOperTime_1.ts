import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    FuncCard_SetPowerOperTime_1(
      addr: number,
      portAddr: number,
      funcCardAddr: number,
      bBroadcast: boolean,
      powerOperTime: Array<{
        CloseTime: Date;
        OpenTime: Date;
      }>,
    ): Promise<void>;
    tryFuncCard_SetPowerOperTime_1(
      addr: number,
      portAddr: number,
      funcCardAddr: number,
      powerOperTime: Array<{
        CloseTime: Date;
        OpenTime: Date;
      }>,
    ): Promise<ErrorType | null>;
  }
}
export default function createFuncCard_SetPowerOperTime_1<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  funcCardAddr: number,
  bBroadcast: Broadcast,
  powerOperTime: Array<{
    CloseTime: Date;
    OpenTime: Date;
  }>,
): Request<Broadcast> {
  let data: Buffer | null;
  data = ((
    $powerOperTime1: Array<{
      CloseTime: Date;
      OpenTime: Date;
    }>,
  ) => {
    let $data1: Buffer | null;
    $data1 = Buffer.alloc(AddressMapping.FuncCard_OperPowerOccupancy);
    if ($powerOperTime1 === null || $powerOperTime1.length < AddressMapping.FuncCard_OperPowerNum) {
      throw new RangeError('Invalid request arguments');
    }
    let $num1: number = 0;
    for (let $i1 = 0; $i1 < AddressMapping.FuncCard_OperPowerNum; $i1++) {
      $data1.writeUInt8(
        (($data2: number) => ((((($data2 / 10) | 0) << 4) + (($data2 % 10) | 0)) | 0) & 255)(
          setterPayload.at($powerOperTime1, $i1).OpenTime.getHours(),
        ) & 255,
        ($num1 + AddressMapping.FuncCard_OpenTimeHourIndex) | 0,
      );
      $data1.writeUInt8(
        (($data3: number) => ((((($data3 / 10) | 0) << 4) + (($data3 % 10) | 0)) | 0) & 255)(
          setterPayload.at($powerOperTime1, $i1).OpenTime.getMinutes(),
        ) & 255,
        ($num1 + AddressMapping.FuncCard_OpenTimeMinuteIndex) | 0,
      );
      $data1.writeUInt8(
        (($data4: number) => ((((($data4 / 10) | 0) << 4) + (($data4 % 10) | 0)) | 0) & 255)(
          setterPayload.at($powerOperTime1, $i1).OpenTime.getSeconds(),
        ) & 255,
        ($num1 + AddressMapping.FuncCard_OpenTimeSecondIndex) | 0,
      );
      $data1.writeUInt8(
        (($data5: number) => ((((($data5 / 10) | 0) << 4) + (($data5 % 10) | 0)) | 0) & 255)(
          setterPayload.at($powerOperTime1, $i1).CloseTime.getHours(),
        ) & 255,
        ($num1 + AddressMapping.FuncCard_CloseTimeHourIndex) | 0,
      );
      $data1.writeUInt8(
        (($data6: number) => ((((($data6 / 10) | 0) << 4) + (($data6 % 10) | 0)) | 0) & 255)(
          setterPayload.at($powerOperTime1, $i1).CloseTime.getMinutes(),
        ) & 255,
        ($num1 + AddressMapping.FuncCard_CloseTimeMinuteIndex) | 0,
      );
      $data1.writeUInt8(
        (($data7: number) => ((((($data7 / 10) | 0) << 4) + (($data7 % 10) | 0)) | 0) & 255)(
          setterPayload.at($powerOperTime1, $i1).CloseTime.getSeconds(),
        ) & 255,
        ($num1 + AddressMapping.FuncCard_CloseTimeSecondIndex) | 0,
      );
      $num1 =
        ($num1 +
          ((AddressMapping.FuncCard_OpenPowerTimeOccupancy +
            AddressMapping.FuncCard_ClosePowerTimeOccupancy) |
            0)) |
        0;
    }
    if ($data1 === null) throw new RangeError('Invalid MakePowerOperTime argument');
    return $data1;
  })(powerOperTime);
  let num: number = (AddressMapping.FuncCard_PowerOperTimeAddr >>> 16) & 65535;
  let num2: number = AddressMapping.FuncCard_PowerOperTimeAddr & 65535;
  if (data.length !== AddressMapping.FuncCard_OperPowerOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(data, bBroadcast, 'FuncCard_SetPowerOperTime_1');
  req.destination = addr;
  req.deviceType = 2 & 255;
  req.port = portAddr;
  req.rcvIndex = funcCardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.FuncCard_SetPowerOperTime_1 = async function FuncCard_SetPowerOperTime_1(
  this: Session,
  addr: number,
  portAddr: number,
  funcCardAddr: number,
  bBroadcast: boolean,
  powerOperTime: Array<{
    CloseTime: Date;
    OpenTime: Date;
  }>,
): Promise<void> {
  const req = createFuncCard_SetPowerOperTime_1(
    addr,
    portAddr,
    funcCardAddr,
    bBroadcast,
    powerOperTime,
  );
  await this.connection.send(req);
};
Session.prototype.tryFuncCard_SetPowerOperTime_1 = async function tryFuncCard_SetPowerOperTime_1(
  this: Session,
  addr: number,
  portAddr: number,
  funcCardAddr: number,
  powerOperTime: Array<{
    CloseTime: Date;
    OpenTime: Date;
  }>,
): Promise<ErrorType | null> {
  const req = createFuncCard_SetPowerOperTime_1(addr, portAddr, funcCardAddr, false, powerOperTime);
  return (await this.connection.trySend(req))?.ack ?? null;
};
