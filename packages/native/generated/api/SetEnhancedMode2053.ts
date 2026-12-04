import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetEnhancedMode2053(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      EnhancedModeSwitch2053: boolean,
      EnhancedMode2053: number,
    ): Promise<void>;
    trySetEnhancedMode2053(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      EnhancedModeSwitch2053: boolean,
      EnhancedMode2053: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetEnhancedMode2053<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  EnhancedModeSwitch2053: boolean,
  EnhancedMode2053: number,
): Request<Broadcast> {
  let array: Buffer | null = Buffer.from([0]);
  if (EnhancedModeSwitch2053) {
    array.writeUInt8((setterPayload.at(array, 0) | 128) & 255, 0);
  }
  array.writeUInt8((setterPayload.at(array, 0) + EnhancedMode2053) & 255, 0);
  let num: number = (AddressMapping.EnhancedMode2053Addr >>> 16) & 65535;
  let num2: number = AddressMapping.EnhancedMode2053Addr & 65535;
  if (array.length !== AddressMapping.EnhancedMode2053Occupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(array, bBroadcast, 'SetEnhancedMode2053');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetEnhancedMode2053 = async function SetEnhancedMode2053(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  EnhancedModeSwitch2053: boolean,
  EnhancedMode2053: number,
): Promise<void> {
  const req = createSetEnhancedMode2053(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    EnhancedModeSwitch2053,
    EnhancedMode2053,
  );
  await this.connection.send(req);
};
Session.prototype.trySetEnhancedMode2053 = async function trySetEnhancedMode2053(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  EnhancedModeSwitch2053: boolean,
  EnhancedMode2053: number,
): Promise<ErrorType | null> {
  const req = createSetEnhancedMode2053(
    addr,
    portAddr,
    scanBoardAddr,
    false,
    EnhancedModeSwitch2053,
    EnhancedMode2053,
  );
  return (await this.connection.trySend(req))?.ack ?? null;
};
