import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetConnectRelayTemperature(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      connectRelayTemperature: number,
    ): Promise<void>;
    trySetConnectRelayTemperature(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      connectRelayTemperature: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetConnectRelayTemperature<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  connectRelayTemperature: number,
): Request<Broadcast> {
  let data: number = Math.fround(Math.fround(connectRelayTemperature) * 2) | 0;
  let bytes = setterPayload.patchInteger(AddressMapping.ConnectRelayTemperatureOccupancy, data);
  let num: number = (AddressMapping.ConnectRelayTemperatureAddr >>> 16) & 65535;
  let num2: number = AddressMapping.ConnectRelayTemperatureAddr & 65535;
  if (bytes.length !== AddressMapping.ConnectRelayTemperatureOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(bytes, bBroadcast, 'SetConnectRelayTemperature');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetConnectRelayTemperature = async function SetConnectRelayTemperature(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  connectRelayTemperature: number,
): Promise<void> {
  const req = createSetConnectRelayTemperature(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    connectRelayTemperature,
  );
  await this.connection.send(req);
};
Session.prototype.trySetConnectRelayTemperature = async function trySetConnectRelayTemperature(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  connectRelayTemperature: number,
): Promise<ErrorType | null> {
  const req = createSetConnectRelayTemperature(
    addr,
    portAddr,
    scanBoardAddr,
    false,
    connectRelayTemperature,
  );
  return (await this.connection.trySend(req))?.ack ?? null;
};
