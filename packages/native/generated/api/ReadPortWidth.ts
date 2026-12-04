import { decodeUIntLE, Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    ReadPortWidth(addr: number, index: number): Promise<number>;
    tryReadPortWidth(addr: number, index: number): Promise<Packet | null>;
  }
}
export default function createReadPortWidth(addr: number, index: number): Request {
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
  const req = new Request(AddressMapping.PortWidthOccupancy, 'ReadPortWidth');
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.ReadPortWidth = async function ReadPortWidth(
  this: Session,
  addr: number,
  index: number,
): Promise<number> {
  const req = createReadPortWidth(addr, index);
  return decodeUIntLE(await this.connection.send(req));
};
Session.prototype.tryReadPortWidth = async function tryReadPortWidth(
  this: Session,
  addr: number,
  index: number,
): Promise<Packet | null> {
  const req = createReadPortWidth(addr, index);
  return this.connection.trySend(req);
};
