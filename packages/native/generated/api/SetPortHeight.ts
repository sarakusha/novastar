import { encodeUIntLE, ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetPortHeight(
      addr: number,
      bBroadcast: boolean,
      portHeight: number,
      index: number,
    ): Promise<void>;
    trySetPortHeight(addr: number, portHeight: number, index: number): Promise<ErrorType | null>;
  }
}
export default function createSetPortHeight<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
  portHeight: number,
  index: number,
): Request<Broadcast> {
  const $data = encodeUIntLE(portHeight, AddressMapping.PortHeightOccupancy);
  let num: number;
  let num2: number;
  if (index >= AddressMapping.New32PortOccupancy) {
    num =
      ((AddressMapping.PortHeightNew32Addr +
        (Math.imul(AddressMapping.PortOccupancy, (index - AddressMapping.New32PortOccupancy) | 0) |
          0)) >>
        16) &
      65535;
    num2 =
      (AddressMapping.PortHeightNew32Addr +
        (Math.imul(AddressMapping.PortOccupancy, (index - AddressMapping.New32PortOccupancy) | 0) |
          0)) &
      65535;
  } else {
    if (index >= AddressMapping.New16PortOccupancy) {
      num =
        ((AddressMapping.PortHeightNew16Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New16PortOccupancy) | 0,
          ) |
            0)) >>
          16) &
        65535;
      num2 =
        (AddressMapping.PortHeightNew16Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New16PortOccupancy) | 0,
          ) |
            0)) &
        65535;
    } else {
      if (index >= AddressMapping.NewPortOccupancy) {
        num =
          ((AddressMapping.PortHeightNewAddr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.NewPortOccupancy) | 0,
            ) |
              0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortHeightNewAddr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.NewPortOccupancy) | 0,
            ) |
              0)) &
          65535;
      } else {
        num =
          ((AddressMapping.PortHeightAddr + (Math.imul(AddressMapping.PortOccupancy, index) | 0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortHeightAddr + (Math.imul(AddressMapping.PortOccupancy, index) | 0)) &
          65535;
      }
    }
  }
  const req = new Request($data, bBroadcast, 'SetPortHeight');
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetPortHeight = async function SetPortHeight(
  this: Session,
  addr: number,
  bBroadcast: boolean,
  portHeight: number,
  index: number,
): Promise<void> {
  const req = createSetPortHeight(addr, bBroadcast, portHeight, index);
  await this.connection.send(req);
};
Session.prototype.trySetPortHeight = async function trySetPortHeight(
  this: Session,
  addr: number,
  portHeight: number,
  index: number,
): Promise<ErrorType | null> {
  const req = createSetPortHeight(addr, false, portHeight, index);
  return (await this.connection.trySend(req))?.ack ?? null;
};
