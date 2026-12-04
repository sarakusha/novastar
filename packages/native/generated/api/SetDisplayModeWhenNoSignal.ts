import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import { DisplayModeTypeEnum } from '../DisplayModeType';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetDisplayModeWhenNoSignal(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      offLineStatusType: DisplayModeTypeEnum,
      noDVIStatusType: DisplayModeTypeEnum,
    ): Promise<void>;
    trySetDisplayModeWhenNoSignal(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      offLineStatusType: DisplayModeTypeEnum,
      noDVIStatusType: DisplayModeTypeEnum,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetDisplayModeWhenNoSignal<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  offLineStatusType: DisplayModeTypeEnum,
  noDVIStatusType: DisplayModeTypeEnum,
): Request<Broadcast> {
  if (offLineStatusType === DisplayModeTypeEnum.Unknown) {
    throw new RangeError('Invalid request arguments');
  }
  if (noDVIStatusType === DisplayModeTypeEnum.Unknown) {
    throw new RangeError('Invalid request arguments');
  }
  let data: Buffer | null;
  data = (($offLineStatusType1: DisplayModeTypeEnum, $noDVIStatusType1: DisplayModeTypeEnum) => {
    let $data1: Buffer | null;
    $data1 = Buffer.alloc(AddressMapping.ShowLastFrameWhenCableNotConectedOccupancy);
    switch ($offLineStatusType1) {
      case DisplayModeTypeEnum.BlackScreen:
        $data1.writeUInt8(setterPayload.at($data1, 0) & 255, 0);
        break;
      case DisplayModeTypeEnum.LastFrame:
        $data1.writeUInt8((setterPayload.at($data1, 0) | 1) & 255 & 255, 0);
        break;
      case DisplayModeTypeEnum.ShowLogo:
        $data1.writeUInt8((setterPayload.at($data1, 0) | 2) & 255 & 255, 0);
        break;
    }
    switch ($noDVIStatusType1) {
      case DisplayModeTypeEnum.BlackScreen:
        $data1.writeUInt8(setterPayload.at($data1, 0) & 255, 0);
        break;
      case DisplayModeTypeEnum.LastFrame:
        $data1.writeUInt8((setterPayload.at($data1, 0) | 4) & 255 & 255, 0);
        break;
      case DisplayModeTypeEnum.ShowLogo:
        $data1.writeUInt8((setterPayload.at($data1, 0) | 8) & 255 & 255, 0);
        break;
    }
    if ($data1 === null) throw new RangeError('Invalid MakeDisplayModeBytes argument');
    return $data1;
  })(offLineStatusType, noDVIStatusType);
  let num: number = (AddressMapping.ShowLastFrameWhenCableNotConectedAddr >>> 16) & 65535;
  let num2: number = AddressMapping.ShowLastFrameWhenCableNotConectedAddr & 65535;
  if (data.length !== AddressMapping.ShowLastFrameWhenCableNotConectedOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(data, bBroadcast, 'SetDisplayModeWhenNoSignal');
  req.destination = addr;
  req.deviceType = 1 & 255;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetDisplayModeWhenNoSignal = async function SetDisplayModeWhenNoSignal(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  offLineStatusType: DisplayModeTypeEnum,
  noDVIStatusType: DisplayModeTypeEnum,
): Promise<void> {
  const req = createSetDisplayModeWhenNoSignal(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    offLineStatusType,
    noDVIStatusType,
  );
  await this.connection.send(req);
};
Session.prototype.trySetDisplayModeWhenNoSignal = async function trySetDisplayModeWhenNoSignal(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  offLineStatusType: DisplayModeTypeEnum,
  noDVIStatusType: DisplayModeTypeEnum,
): Promise<ErrorType | null> {
  const req = createSetDisplayModeWhenNoSignal(
    addr,
    portAddr,
    scanBoardAddr,
    false,
    offLineStatusType,
    noDVIStatusType,
  );
  return (await this.connection.trySend(req))?.ack ?? null;
};
