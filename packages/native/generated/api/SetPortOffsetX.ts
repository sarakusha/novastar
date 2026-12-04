import { encodeUIntLE, ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetPortOffsetX(
      addr: number,
      bBroadcast: boolean,
      portOffsetX: number,
      index: number,
    ): Promise<void>;
    trySetPortOffsetX(addr: number, portOffsetX: number, index: number): Promise<ErrorType | null>;
  }
}
export default function createSetPortOffsetX<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
  portOffsetX: number,
  index: number,
): Request<Broadcast> {
  const $data = encodeUIntLE(portOffsetX, AddressMapping.PortOffsetXOccupancy);
  let num: number;
  let num2: number;
  if (index >= AddressMapping.New32PortOccupancy) {
    num =
      ((AddressMapping.PortOffsetXNew32Addr +
        (Math.imul(AddressMapping.PortOccupancy, (index - AddressMapping.New32PortOccupancy) | 0) |
          0)) >>
        16) &
      65535;
    num2 =
      (AddressMapping.PortOffsetXNew32Addr +
        (Math.imul(AddressMapping.PortOccupancy, (index - AddressMapping.New32PortOccupancy) | 0) |
          0)) &
      65535;
  } else {
    if (index >= AddressMapping.New16PortOccupancy) {
      num =
        ((AddressMapping.PortOffsetXNew16Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New16PortOccupancy) | 0,
          ) |
            0)) >>
          16) &
        65535;
      num2 =
        (AddressMapping.PortOffsetXNew16Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New16PortOccupancy) | 0,
          ) |
            0)) &
        65535;
    } else {
      if (index >= AddressMapping.NewPortOccupancy) {
        num =
          ((AddressMapping.PortOffsetXNewAddr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.NewPortOccupancy) | 0,
            ) |
              0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortOffsetXNewAddr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.NewPortOccupancy) | 0,
            ) |
              0)) &
          65535;
      } else {
        num =
          ((AddressMapping.PortOffsetXAddr +
            (Math.imul(AddressMapping.PortOccupancy, index) | 0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortOffsetXAddr + (Math.imul(AddressMapping.PortOccupancy, index) | 0)) &
          65535;
      }
    }
  }
  const req = new Request($data, bBroadcast, 'SetPortOffsetX');
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetPortOffsetX = async function SetPortOffsetX(
  this: Session,
  addr: number,
  bBroadcast: boolean,
  portOffsetX: number,
  index: number,
): Promise<void> {
  const req = createSetPortOffsetX(addr, bBroadcast, portOffsetX, index);
  await this.connection.send(req);
};
Session.prototype.trySetPortOffsetX = async function trySetPortOffsetX(
  this: Session,
  addr: number,
  portOffsetX: number,
  index: number,
): Promise<ErrorType | null> {
  const req = createSetPortOffsetX(addr, false, portOffsetX, index);
  return (await this.connection.trySend(req))?.ack ?? null;
};
