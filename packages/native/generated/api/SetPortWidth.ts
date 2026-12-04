import { encodeUIntLE, ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetPortWidth(
      addr: number,
      bBroadcast: boolean,
      portWidth: number,
      index: number,
    ): Promise<void>;
    trySetPortWidth(addr: number, portWidth: number, index: number): Promise<ErrorType | null>;
  }
}
export default function createSetPortWidth<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
  portWidth: number,
  index: number,
): Request<Broadcast> {
  const $data = encodeUIntLE(portWidth, AddressMapping.PortWidthOccupancy);
  let num: number;
  let num2: number;
  if (index >= AddressMapping.New32PortOccupancy) {
    num =
      ((AddressMapping.PortWidthNew32Addr +
        (Math.imul(AddressMapping.PortOccupancy, (index - AddressMapping.New32PortOccupancy) | 0) |
          0)) >>
        16) &
      65535;
    num2 =
      (AddressMapping.PortWidthNew32Addr +
        (Math.imul(AddressMapping.PortOccupancy, (index - AddressMapping.New32PortOccupancy) | 0) |
          0)) &
      65535;
  } else {
    if (index >= AddressMapping.New16PortOccupancy) {
      num =
        ((AddressMapping.PortWidthNew16Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New16PortOccupancy) | 0,
          ) |
            0)) >>
          16) &
        65535;
      num2 =
        (AddressMapping.PortWidthNew16Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New16PortOccupancy) | 0,
          ) |
            0)) &
        65535;
    } else {
      if (index >= AddressMapping.NewPortOccupancy) {
        num =
          ((AddressMapping.PortWidthNewAddr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.NewPortOccupancy) | 0,
            ) |
              0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortWidthNewAddr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.NewPortOccupancy) | 0,
            ) |
              0)) &
          65535;
      } else {
        num =
          ((AddressMapping.PortWidthAddr + (Math.imul(AddressMapping.PortOccupancy, index) | 0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortWidthAddr + (Math.imul(AddressMapping.PortOccupancy, index) | 0)) &
          65535;
      }
    }
  }
  const req = new Request($data, bBroadcast, 'SetPortWidth');
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetPortWidth = async function SetPortWidth(
  this: Session,
  addr: number,
  bBroadcast: boolean,
  portWidth: number,
  index: number,
): Promise<void> {
  const req = createSetPortWidth(addr, bBroadcast, portWidth, index);
  await this.connection.send(req);
};
Session.prototype.trySetPortWidth = async function trySetPortWidth(
  this: Session,
  addr: number,
  portWidth: number,
  index: number,
): Promise<ErrorType | null> {
  const req = createSetPortWidth(addr, false, portWidth, index);
  return (await this.connection.trySend(req))?.ack ?? null;
};
