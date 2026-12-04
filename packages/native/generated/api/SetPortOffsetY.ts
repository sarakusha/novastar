import { encodeUIntLE, ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetPortOffsetY(
      addr: number,
      bBroadcast: boolean,
      portOffsetY: number,
      index: number,
    ): Promise<void>;
    trySetPortOffsetY(addr: number, portOffsetY: number, index: number): Promise<ErrorType | null>;
  }
}
export default function createSetPortOffsetY<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
  portOffsetY: number,
  index: number,
): Request<Broadcast> {
  const $data = encodeUIntLE(portOffsetY, AddressMapping.PortOffsetYOccupancy);
  let num: number;
  let num2: number;
  if (index >= AddressMapping.New32PortOccupancy) {
    num =
      ((AddressMapping.PortOffsetYNew32Addr +
        (Math.imul(AddressMapping.PortOccupancy, (index - AddressMapping.New32PortOccupancy) | 0) |
          0)) >>
        16) &
      65535;
    num2 =
      (AddressMapping.PortOffsetYNew32Addr +
        (Math.imul(AddressMapping.PortOccupancy, (index - AddressMapping.New32PortOccupancy) | 0) |
          0)) &
      65535;
  } else {
    if (index >= AddressMapping.New16PortOccupancy) {
      num =
        ((AddressMapping.PortOffsetYNew16Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New16PortOccupancy) | 0,
          ) |
            0)) >>
          16) &
        65535;
      num2 =
        (AddressMapping.PortOffsetYNew16Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New16PortOccupancy) | 0,
          ) |
            0)) &
        65535;
    } else {
      if (index >= AddressMapping.NewPortOccupancy) {
        num =
          ((AddressMapping.PortOffsetYNewAddr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.NewPortOccupancy) | 0,
            ) |
              0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortOffsetYNewAddr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.NewPortOccupancy) | 0,
            ) |
              0)) &
          65535;
      } else {
        num =
          ((AddressMapping.PortOffsetYAddr +
            (Math.imul(AddressMapping.PortOccupancy, index) | 0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortOffsetYAddr + (Math.imul(AddressMapping.PortOccupancy, index) | 0)) &
          65535;
      }
    }
  }
  const req = new Request($data, bBroadcast, 'SetPortOffsetY');
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetPortOffsetY = async function SetPortOffsetY(
  this: Session,
  addr: number,
  bBroadcast: boolean,
  portOffsetY: number,
  index: number,
): Promise<void> {
  const req = createSetPortOffsetY(addr, bBroadcast, portOffsetY, index);
  await this.connection.send(req);
};
Session.prototype.trySetPortOffsetY = async function trySetPortOffsetY(
  this: Session,
  addr: number,
  portOffsetY: number,
  index: number,
): Promise<ErrorType | null> {
  const req = createSetPortOffsetY(addr, false, portOffsetY, index);
  return (await this.connection.trySend(req))?.ack ?? null;
};
