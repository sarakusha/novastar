import { encodeUIntLE, ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetPortEnable(
      addr: number,
      bBroadcast: boolean,
      portEnable: number,
      index: number,
    ): Promise<void>;
    trySetPortEnable(addr: number, portEnable: number, index: number): Promise<ErrorType | null>;
  }
}
export default function createSetPortEnable<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
  portEnable: number,
  index: number,
): Request<Broadcast> {
  const $data = encodeUIntLE(portEnable, AddressMapping.PortEnableOccupancy);
  let num: number;
  let num2: number;
  if (index >= AddressMapping.New32PortOccupancy) {
    num =
      ((AddressMapping.PortEnableNext32Addr +
        (Math.imul(AddressMapping.PortOccupancy, (index - AddressMapping.New32PortOccupancy) | 0) |
          0)) >>
        16) &
      65535;
    num2 =
      (AddressMapping.PortEnableNext32Addr +
        (Math.imul(AddressMapping.PortOccupancy, (index - AddressMapping.New32PortOccupancy) | 0) |
          0)) &
      65535;
  } else {
    if (index >= AddressMapping.New16PortOccupancy) {
      num =
        ((AddressMapping.PortEnableNext16Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New16PortOccupancy) | 0,
          ) |
            0)) >>
          16) &
        65535;
      num2 =
        (AddressMapping.PortEnableNext16Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New16PortOccupancy) | 0,
          ) |
            0)) &
        65535;
    } else {
      if (index >= AddressMapping.NewPortOccupancy) {
        num =
          ((AddressMapping.PortEnableNextAddr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.NewPortOccupancy) | 0,
            ) |
              0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortEnableNextAddr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.NewPortOccupancy) | 0,
            ) |
              0)) &
          65535;
      } else {
        num =
          ((AddressMapping.PortEnableAddr + (Math.imul(AddressMapping.PortOccupancy, index) | 0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortEnableAddr + (Math.imul(AddressMapping.PortOccupancy, index) | 0)) &
          65535;
      }
    }
  }
  const req = new Request($data, bBroadcast, 'SetPortEnable');
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetPortEnable = async function SetPortEnable(
  this: Session,
  addr: number,
  bBroadcast: boolean,
  portEnable: number,
  index: number,
): Promise<void> {
  const req = createSetPortEnable(addr, bBroadcast, portEnable, index);
  await this.connection.send(req);
};
Session.prototype.trySetPortEnable = async function trySetPortEnable(
  this: Session,
  addr: number,
  portEnable: number,
  index: number,
): Promise<ErrorType | null> {
  const req = createSetPortEnable(addr, false, portEnable, index);
  return (await this.connection.trySend(req))?.ack ?? null;
};
