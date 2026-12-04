import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetDisConnectRelayTemperature(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      disConnectRelayTemperature: number,
    ): Promise<void>;
    trySetDisConnectRelayTemperature(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      disConnectRelayTemperature: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetDisConnectRelayTemperature<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  disConnectRelayTemperature: number,
): Request<Broadcast> {
  let data: number = Math.fround(Math.fround(disConnectRelayTemperature) * 2) | 0;
  let bytes = setterPayload.patchInteger(AddressMapping.DisConnectRelayTemperatureOccupancy, data);
  let num: number = (AddressMapping.DisConnectRelayTemperatureAddr >>> 16) & 65535;
  let num2: number = AddressMapping.DisConnectRelayTemperatureAddr & 65535;
  if (bytes.length !== AddressMapping.DisConnectRelayTemperatureOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(bytes, bBroadcast, 'SetDisConnectRelayTemperature');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetDisConnectRelayTemperature = async function SetDisConnectRelayTemperature(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  disConnectRelayTemperature: number,
): Promise<void> {
  const req = createSetDisConnectRelayTemperature(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    disConnectRelayTemperature,
  );
  await this.connection.send(req);
};
Session.prototype.trySetDisConnectRelayTemperature =
  async function trySetDisConnectRelayTemperature(
    this: Session,
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    disConnectRelayTemperature: number,
  ): Promise<ErrorType | null> {
    const req = createSetDisConnectRelayTemperature(
      addr,
      portAddr,
      scanBoardAddr,
      false,
      disConnectRelayTemperature,
    );
    return (await this.connection.trySend(req))?.ack ?? null;
  };
