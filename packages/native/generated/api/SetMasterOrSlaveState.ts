import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import { DeviceStateTypesEnum } from '../DeviceStateTypes';
declare module '@novastar/codec' {
  interface API {
    SetMasterOrSlaveState(addr: number, stateType: DeviceStateTypesEnum): Promise<void>;
    trySetMasterOrSlaveState(
      addr: number,
      stateType: DeviceStateTypesEnum,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetMasterOrSlaveState(
  addr: number,
  stateType: DeviceStateTypesEnum,
): Request {
  let data: Buffer | null;
  data = (($stateType1: DeviceStateTypesEnum) => {
    let $data1: Buffer | null;
    $data1 = null;
    switch ($stateType1) {
      case DeviceStateTypesEnum.Device_Master:
        $data1 = Buffer.from([90]);
        break;
      case DeviceStateTypesEnum.Device_Slave:
        $data1 = Buffer.from([165]);
        break;
      case DeviceStateTypesEnum.Other:
        $data1 = Buffer.from([255]);
        break;
    }
    if ($data1 === null) throw new RangeError('Invalid GetCommond argument');
    return $data1;
  })(stateType);
  let num: number = (AddressMapping.MasterOrSlaveDeviceStateAddr >>> 16) & 65535;
  let num2: number = AddressMapping.MasterOrSlaveDeviceStateAddr & 65535;
  if (data.length !== AddressMapping.MasterOrSlaveDeviceStateOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(data, false, 'SetMasterOrSlaveState');
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetMasterOrSlaveState = async function SetMasterOrSlaveState(
  this: Session,
  addr: number,
  stateType: DeviceStateTypesEnum,
): Promise<void> {
  const req = createSetMasterOrSlaveState(addr, stateType);
  await this.connection.send(req);
};
Session.prototype.trySetMasterOrSlaveState = async function trySetMasterOrSlaveState(
  this: Session,
  addr: number,
  stateType: DeviceStateTypesEnum,
): Promise<ErrorType | null> {
  const req = createSetMasterOrSlaveState(addr, stateType);
  return (await this.connection.trySend(req))?.ack ?? null;
};
