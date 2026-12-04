import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import { MCTRL1600DVIEnumEnum } from '../MCTRL1600DVIEnum';
declare module '@novastar/codec' {
  interface API {
    WriteDviOf1600OffestInfo(
      addr: number,
      bBroadcast: boolean,
      dviX: number,
      dviY: number,
      dviInfo: number,
    ): Promise<void>;
    tryWriteDviOf1600OffestInfo(
      addr: number,
      dviX: number,
      dviY: number,
      dviInfo: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createWriteDviOf1600OffestInfo<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
  dviX: number,
  dviY: number,
  dviInfo: number,
): Request<Broadcast> {
  let dVIOfOffsetInfoAddr: number;
  dVIOfOffsetInfoAddr = (() => {
    switch (dviInfo) {
      case MCTRL1600DVIEnumEnum.DVI2:
        return AddressMapping.DVIOfOffsetInfoAddr;
      case MCTRL1600DVIEnumEnum.DVI3:
        return AddressMapping.DVIOfOffsetInfoAddr + 4;
      case MCTRL1600DVIEnumEnum.DVI4:
        return AddressMapping.DVIOfOffsetInfoAddr + 8;
      case 4:
        return AddressMapping.DVIOfOffsetInfoAddr + 12;
      default:
        return AddressMapping.DVIOfOffsetInfoAddr;
    }
  })();
  let num: number = (dVIOfOffsetInfoAddr >>> 16) & 65535;
  let num2: number = dVIOfOffsetInfoAddr & 65535;
  const req = new Request(
    [dviX, dviX >>> 8, dviY, dviY >>> 8],
    bBroadcast,
    'WriteDviOf1600OffestInfo',
  );
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.WriteDviOf1600OffestInfo = async function WriteDviOf1600OffestInfo(
  this: Session,
  addr: number,
  bBroadcast: boolean,
  dviX: number,
  dviY: number,
  dviInfo: number,
): Promise<void> {
  const req = createWriteDviOf1600OffestInfo(addr, bBroadcast, dviX, dviY, dviInfo);
  await this.connection.send(req);
};
Session.prototype.tryWriteDviOf1600OffestInfo = async function tryWriteDviOf1600OffestInfo(
  this: Session,
  addr: number,
  dviX: number,
  dviY: number,
  dviInfo: number,
): Promise<ErrorType | null> {
  const req = createWriteDviOf1600OffestInfo(addr, false, dviX, dviY, dviInfo);
  return (await this.connection.trySend(req))?.ack ?? null;
};
