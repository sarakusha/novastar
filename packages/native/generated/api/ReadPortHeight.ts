import { decodeUIntLE, Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    ReadPortHeight(addr: number, index: number): Promise<number>;
    tryReadPortHeight(addr: number, index: number): Promise<Packet | null>;
  }
}
export default function createReadPortHeight(addr: number, index: number): Request {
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
  const req = new Request(AddressMapping.PortHeightOccupancy, 'ReadPortHeight');
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.ReadPortHeight = async function ReadPortHeight(
  this: Session,
  addr: number,
  index: number,
): Promise<number> {
  const req = createReadPortHeight(addr, index);
  return decodeUIntLE(await this.connection.send(req));
};
Session.prototype.tryReadPortHeight = async function tryReadPortHeight(
  this: Session,
  addr: number,
  index: number,
): Promise<Packet | null> {
  const req = createReadPortHeight(addr, index);
  return this.connection.trySend(req);
};
