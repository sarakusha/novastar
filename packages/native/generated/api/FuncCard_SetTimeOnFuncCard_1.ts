import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    FuncCard_SetTimeOnFuncCard_1(
      addr: number,
      portAddr: number,
      funcCardAddr: number,
      bBroadcast: boolean,
      timeOnfuncCard: Date,
    ): Promise<void>;
    tryFuncCard_SetTimeOnFuncCard_1(
      addr: number,
      portAddr: number,
      funcCardAddr: number,
      timeOnfuncCard: Date,
    ): Promise<ErrorType | null>;
  }
}
export default function createFuncCard_SetTimeOnFuncCard_1<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  funcCardAddr: number,
  bBroadcast: Broadcast,
  timeOnfuncCard: Date,
): Request<Broadcast> {
  let data: Buffer | null;
  data = (($timeOnfuncCard1: Date) => {
    let $data1: Buffer | null;
    $data1 = Buffer.alloc(AddressMapping.FuncCard_TimeOnFuncCardOccupancy);
    $data1.writeUInt8(
      (($data2: number) => ((((($data2 / 10) | 0) << 4) + (($data2 % 10) | 0)) | 0) & 255)(
        ($timeOnfuncCard1.getFullYear() - 2000) | 0,
      ) & 255,
      AddressMapping.FuncCard_TimeYearStartIndex,
    );
    $data1.writeUInt8(
      (($data3: number) => ((((($data3 / 10) | 0) << 4) + (($data3 % 10) | 0)) | 0) & 255)(
        $timeOnfuncCard1.getMonth() + 1,
      ) & 255,
      AddressMapping.FuncCard_TimeMonthStartIndex,
    );
    $data1.writeUInt8(
      (($data4: number) => ((((($data4 / 10) | 0) << 4) + (($data4 % 10) | 0)) | 0) & 255)(
        $timeOnfuncCard1.getDate(),
      ) & 255,
      AddressMapping.FuncCard_TimeDayStartIndex,
    );
    $data1.writeUInt8(
      (($data5: number) => ((((($data5 / 10) | 0) << 4) + (($data5 % 10) | 0)) | 0) & 255)(
        ($timeOnfuncCard1.getDay() + 1) | 0 | 0,
      ) & 255,
      AddressMapping.FuncCard_TimeWeekDayStartIndex,
    );
    $data1.writeUInt8(
      (($data6: number) => ((((($data6 / 10) | 0) << 4) + (($data6 % 10) | 0)) | 0) & 255)(
        $timeOnfuncCard1.getHours(),
      ) & 255,
      AddressMapping.FuncCard_TimeHourStartIndex,
    );
    $data1.writeUInt8(
      (($data7: number) => ((((($data7 / 10) | 0) << 4) + (($data7 % 10) | 0)) | 0) & 255)(
        $timeOnfuncCard1.getMinutes(),
      ) & 255,
      AddressMapping.FuncCard_TimeMinuteStartIndex,
    );
    $data1.writeUInt8(
      (($data8: number) => ((((($data8 / 10) | 0) << 4) + (($data8 % 10) | 0)) | 0) & 255)(
        $timeOnfuncCard1.getSeconds(),
      ) & 255,
      AddressMapping.FuncCard_TimeSecondStartIndex,
    );
    if ($data1 === null) throw new RangeError('Invalid MakeTimeOnFuncCardBytes argument');
    return $data1;
  })(timeOnfuncCard);
  let num: number = (AddressMapping.FuncCard_TimeOnFuncCardAddr >>> 16) & 65535;
  let num2: number = AddressMapping.FuncCard_TimeOnFuncCardAddr & 65535;
  if (data.length !== AddressMapping.FuncCard_TimeOnFuncCardOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(data, bBroadcast, 'FuncCard_SetTimeOnFuncCard_1');
  req.destination = addr;
  req.deviceType = 2 & 255;
  req.port = portAddr;
  req.rcvIndex = funcCardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.FuncCard_SetTimeOnFuncCard_1 = async function FuncCard_SetTimeOnFuncCard_1(
  this: Session,
  addr: number,
  portAddr: number,
  funcCardAddr: number,
  bBroadcast: boolean,
  timeOnfuncCard: Date,
): Promise<void> {
  const req = createFuncCard_SetTimeOnFuncCard_1(
    addr,
    portAddr,
    funcCardAddr,
    bBroadcast,
    timeOnfuncCard,
  );
  await this.connection.send(req);
};
Session.prototype.tryFuncCard_SetTimeOnFuncCard_1 = async function tryFuncCard_SetTimeOnFuncCard_1(
  this: Session,
  addr: number,
  portAddr: number,
  funcCardAddr: number,
  timeOnfuncCard: Date,
): Promise<ErrorType | null> {
  const req = createFuncCard_SetTimeOnFuncCard_1(
    addr,
    portAddr,
    funcCardAddr,
    false,
    timeOnfuncCard,
  );
  return (await this.connection.trySend(req))?.ack ?? null;
};
