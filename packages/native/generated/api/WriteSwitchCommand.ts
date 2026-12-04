import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    WriteSwitchCommand(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      isOpen: boolean,
      bBroadcast: boolean,
    ): Promise<void>;
    tryWriteSwitchCommand(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      isOpen: boolean,
    ): Promise<ErrorType | null>;
  }
}
export default function createWriteSwitchCommand<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  isOpen: boolean,
  bBroadcast: Broadcast,
): Request<Broadcast> {
  let array: Buffer | null;
  array = !isOpen ? Buffer.from([27]) : Buffer.from([26]);
  let num: number = (AddressMapping.SwitchAddr >>> 16) & 65535;
  let num2: number = AddressMapping.SwitchAddr & 65535;
  if (array.length !== AddressMapping.SwitchOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'WriteSwitchCommand');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.WriteSwitchCommand = async function WriteSwitchCommand(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  isOpen: boolean,
  bBroadcast: boolean,
): Promise<void> {
  const req = createWriteSwitchCommand(addr, portAddr, scanBoardAddr, isOpen, bBroadcast);
  await this.connection.send(req);
};
Session.prototype.tryWriteSwitchCommand = async function tryWriteSwitchCommand(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  isOpen: boolean,
): Promise<ErrorType | null> {
  const req = createWriteSwitchCommand(addr, portAddr, scanBoardAddr, isOpen, false);
  return (await this.connection.trySend(req))?.ack ?? null;
};
