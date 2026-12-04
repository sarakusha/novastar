import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import { BaudRateTypeEnum } from '../BaudRateType';
import { OutDeviceTypeEnum } from '../OutDeviceType';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    FuncCard_SetOutDevice_1(
      addr: number,
      portAddr: number,
      funcCardAddr: number,
      bBroadcast: boolean,
      outDeviceAddr: number,
      baudType: BaudRateTypeEnum,
      deviceMode: OutDeviceTypeEnum,
    ): Promise<void>;
    tryFuncCard_SetOutDevice_1(
      addr: number,
      portAddr: number,
      funcCardAddr: number,
      outDeviceAddr: number,
      baudType: BaudRateTypeEnum,
      deviceMode: OutDeviceTypeEnum,
    ): Promise<ErrorType | null>;
  }
}
export default function createFuncCard_SetOutDevice_1<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  funcCardAddr: number,
  bBroadcast: Broadcast,
  outDeviceAddr: number,
  baudType: BaudRateTypeEnum,
  deviceMode: OutDeviceTypeEnum,
): Request<Broadcast> {
  let data: Buffer | null;
  data = ((
    $outDeviceAddr1: number,
    $baudType1: BaudRateTypeEnum,
    $deviceMode1: OutDeviceTypeEnum,
  ) => {
    let $data1: Buffer | null;
    switch ($deviceMode1) {
      case OutDeviceTypeEnum.LightSensor:
        $data1 = Buffer.alloc(AddressMapping.FuncCard_WriteOutDeviceOccupancy);
        $data1.writeUInt8($outDeviceAddr1 & 255, 0);
        $data1.writeUInt8($baudType1 & 255 & 255, 1);
        $data1.writeUInt8(0 & 255, 2);
        setterPayload.copy(
          Buffer.from([85, 170, 1, 2, 128, 255, 129]),
          0,
          $data1,
          AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy,
          AddressMapping.FuncCard_WriteOutDeviceProtocolOccupancy,
        );
        break;
      case OutDeviceTypeEnum.TemAndHumSesor:
        $data1 = Buffer.alloc(AddressMapping.FuncCard_WriteTAndHumDeviceOccupancy);
        $data1.writeUInt8($outDeviceAddr1 & 255, 0);
        $data1.writeUInt8($baudType1 & 255 & 255, 1);
        $data1.writeUInt8(1 & 255, 2);
        setterPayload.copy(
          Buffer.from([85, 170, 130]),
          0,
          $data1,
          AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy,
          AddressMapping.FuncCard_WriteTAndHumDeviceProtocolOccupancy,
        );
        break;
      case OutDeviceTypeEnum.Emitter_3D:
        $data1 = Buffer.alloc(AddressMapping.FuncCard_WriteOutDeviceOccupancy);
        $data1.writeUInt8($outDeviceAddr1 & 255, 0);
        $data1.writeUInt8($baudType1 & 255 & 255, 1);
        $data1.writeUInt8(2 & 255, 2);
        setterPayload.copy(
          Buffer.from([85, 170, 1, 2, 128, 255, 129]),
          0,
          $data1,
          AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy,
          AddressMapping.FuncCard_WriteOutDeviceProtocolOccupancy,
        );
        break;
      case OutDeviceTypeEnum.TemperatureSensor:
        $data1 = Buffer.alloc(AddressMapping.FuncCard_WriteOutDeviceOccupancy);
        $data1.writeUInt8($outDeviceAddr1 & 255, 0);
        $data1.writeUInt8($baudType1 & 255 & 255, 1);
        $data1.writeUInt8(3 & 255, 2);
        setterPayload.copy(
          Buffer.from([85, 170, 1, 2, 128, 255, 129]),
          0,
          $data1,
          AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy,
          AddressMapping.FuncCard_WriteOutDeviceProtocolOccupancy,
        );
        break;
      case OutDeviceTypeEnum.HumiditySensor:
        $data1 = Buffer.alloc(AddressMapping.FuncCard_WriteOutDeviceOccupancy);
        $data1.writeUInt8($outDeviceAddr1 & 255, 0);
        $data1.writeUInt8($baudType1 & 255 & 255, 1);
        $data1.writeUInt8(4 & 255, 2);
        setterPayload.copy(
          Buffer.from([85, 170, 1, 2, 128, 255, 129]),
          0,
          $data1,
          AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy,
          AddressMapping.FuncCard_WriteOutDeviceProtocolOccupancy,
        );
        break;
      default:
        throw new RangeError('Invalid request arguments');
    }
    if ($data1 === null) throw new RangeError('Invalid MakeOutDeviceBytes argument');
    return $data1;
  })(outDeviceAddr, baudType, deviceMode);
  let num: number = (AddressMapping.FuncCard_WriteOutDeviceAddr >>> 16) & 65535;
  let num2: number = AddressMapping.FuncCard_WriteOutDeviceAddr & 65535;
  let num3: number = 0;
  switch (deviceMode) {
    case OutDeviceTypeEnum.LightSensor:
    case OutDeviceTypeEnum.Emitter_3D:
    case OutDeviceTypeEnum.TemperatureSensor:
    case OutDeviceTypeEnum.HumiditySensor:
      num3 = AddressMapping.FuncCard_WriteOutDeviceOccupancy;
      break;
    case OutDeviceTypeEnum.TemAndHumSesor:
      num3 = AddressMapping.FuncCard_WriteTAndHumDeviceOccupancy;
      break;
  }
  if (data.length !== num3) throw new RangeError('Invalid payload length');
  const req = new Request(data, bBroadcast, 'FuncCard_SetOutDevice_1');
  req.destination = addr;
  req.deviceType = 2 & 255;
  req.port = portAddr;
  req.rcvIndex = funcCardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.FuncCard_SetOutDevice_1 = async function FuncCard_SetOutDevice_1(
  this: Session,
  addr: number,
  portAddr: number,
  funcCardAddr: number,
  bBroadcast: boolean,
  outDeviceAddr: number,
  baudType: BaudRateTypeEnum,
  deviceMode: OutDeviceTypeEnum,
): Promise<void> {
  const req = createFuncCard_SetOutDevice_1(
    addr,
    portAddr,
    funcCardAddr,
    bBroadcast,
    outDeviceAddr,
    baudType,
    deviceMode,
  );
  await this.connection.send(req);
};
Session.prototype.tryFuncCard_SetOutDevice_1 = async function tryFuncCard_SetOutDevice_1(
  this: Session,
  addr: number,
  portAddr: number,
  funcCardAddr: number,
  outDeviceAddr: number,
  baudType: BaudRateTypeEnum,
  deviceMode: OutDeviceTypeEnum,
): Promise<ErrorType | null> {
  const req = createFuncCard_SetOutDevice_1(
    addr,
    portAddr,
    funcCardAddr,
    false,
    outDeviceAddr,
    baudType,
    deviceMode,
  );
  return (await this.connection.trySend(req))?.ack ?? null;
};
