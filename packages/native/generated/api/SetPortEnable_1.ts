import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetPortEnable_1(
      addr: number,
      bBroadcast: boolean,
      portEnable: number[] | Buffer,
      portIndex: number,
    ): Promise<void>;
    trySetPortEnable_1(
      addr: number,
      portEnable: number[] | Buffer,
      portIndex: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetPortEnable_1<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
  portEnable: number[] | Buffer,
  portIndex: number,
): Request<Broadcast> {
  if (portEnable.length !== AddressMapping.MasterOrSlaveSetOccupancy)
    throw new TypeError(`Invalid buffer size: ${portEnable.length}`);
  let num: number = AddressMapping.PortEnableAddr;
  if (portIndex >= AddressMapping.New32PortOccupancy) {
    num = AddressMapping.PortEnableNext32Addr;
  } else {
    if (portIndex >= AddressMapping.New16PortOccupancy) {
      num = AddressMapping.PortEnableNext16Addr;
    } else {
      if (portIndex >= AddressMapping.NewPortOccupancy) {
        num = AddressMapping.PortEnableNextAddr;
      }
    }
  }
  switch (portIndex) {
    case 0:
      num = (num + ((Math.imul(portIndex, 9) | 0) >>> 0)) >>> 0;
      break;
    case 1:
      num = (num + ((Math.imul(portIndex, 9) | 0) >>> 0)) >>> 0;
      break;
    case 2:
      num = (num + ((Math.imul(portIndex, 9) | 0) >>> 0)) >>> 0;
      break;
    case 3:
      num = (num + ((Math.imul(portIndex, 9) | 0) >>> 0)) >>> 0;
      break;
    case 4:
      num = (num + ((Math.imul((portIndex - 4) | 0, 9) | 0) >>> 0)) >>> 0;
      break;
    case 5:
      num = (num + ((Math.imul((portIndex - 4) | 0, 9) | 0) >>> 0)) >>> 0;
      break;
    case 6:
      num = (num + ((Math.imul((portIndex - 4) | 0, 9) | 0) >>> 0)) >>> 0;
      break;
    case 7:
      num = (num + ((Math.imul((portIndex - 4) | 0, 9) | 0) >>> 0)) >>> 0;
      break;
    case 8:
    case 9:
    case 10:
    case 11:
    case 12:
    case 13:
    case 14:
    case 15:
      num =
        (num +
          ((Math.imul(
            (portIndex - AddressMapping.New16PortOccupancy) | 0,
            AddressMapping.PortOccupancy,
          ) |
            0) >>>
            0)) >>>
        0;
      break;
    default:
      num =
        (num +
          ((Math.imul(
            (portIndex - AddressMapping.New32PortOccupancy) | 0,
            AddressMapping.PortOccupancy,
          ) |
            0) >>>
            0)) >>>
        0;
      break;
  }
  let num2: number = (num >>> 16) & 65535;
  let num3: number = num & 65535;
  const req = new Request(portEnable, bBroadcast, 'SetPortEnable_1');
  req.destination = addr;
  req.address = num2 * 65536 + num3;
  return req;
}
Session.prototype.SetPortEnable_1 = async function SetPortEnable_1(
  this: Session,
  addr: number,
  bBroadcast: boolean,
  portEnable: number[] | Buffer,
  portIndex: number,
): Promise<void> {
  const req = createSetPortEnable_1(addr, bBroadcast, portEnable, portIndex);
  await this.connection.send(req);
};
Session.prototype.trySetPortEnable_1 = async function trySetPortEnable_1(
  this: Session,
  addr: number,
  portEnable: number[] | Buffer,
  portIndex: number,
): Promise<ErrorType | null> {
  const req = createSetPortEnable_1(addr, false, portEnable, portIndex);
  return (await this.connection.trySend(req))?.ack ?? null;
};
