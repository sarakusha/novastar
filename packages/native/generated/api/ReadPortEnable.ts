import { decodeUIntLE, Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    ReadPortEnable(addr: number, index: number): Promise<number>;
    tryReadPortEnable(addr: number, index: number): Promise<Packet | null>;
  }
}
export default function createReadPortEnable(addr: number, index: number): Request {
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
  const req = new Request(AddressMapping.PortEnableOccupancy, 'ReadPortEnable');
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.ReadPortEnable = async function ReadPortEnable(
  this: Session,
  addr: number,
  index: number,
): Promise<number> {
  const req = createReadPortEnable(addr, index);
  return decodeUIntLE(await this.connection.send(req));
};
Session.prototype.tryReadPortEnable = async function tryReadPortEnable(
  this: Session,
  addr: number,
  index: number,
): Promise<Packet | null> {
  const req = createReadPortEnable(addr, index);
  return this.connection.trySend(req);
};
