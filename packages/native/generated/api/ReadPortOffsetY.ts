import { decodeUIntLE, Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    ReadPortOffsetY(addr: number, index: number): Promise<number>;
    tryReadPortOffsetY(addr: number, index: number): Promise<Packet | null>;
  }
}
export default function createReadPortOffsetY(addr: number, index: number): Request {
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
  const req = new Request(AddressMapping.PortOffsetYOccupancy, 'ReadPortOffsetY');
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.ReadPortOffsetY = async function ReadPortOffsetY(
  this: Session,
  addr: number,
  index: number,
): Promise<number> {
  const req = createReadPortOffsetY(addr, index);
  return decodeUIntLE(await this.connection.send(req));
};
Session.prototype.tryReadPortOffsetY = async function tryReadPortOffsetY(
  this: Session,
  addr: number,
  index: number,
): Promise<Packet | null> {
  const req = createReadPortOffsetY(addr, index);
  return this.connection.trySend(req);
};
