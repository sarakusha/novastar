import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import { MCTRL1600DVIEnumEnum } from '../MCTRL1600DVIEnum';
declare module '@novastar/codec' {
  interface API {
    WriteDviOf1600Info(
      addr: number,
      bBroadcast: boolean,
      dviInfoBytes: number[] | Buffer,
      dviInfo: MCTRL1600DVIEnumEnum,
    ): Promise<void>;
    tryWriteDviOf1600Info(
      addr: number,
      dviInfoBytes: number[] | Buffer,
      dviInfo: MCTRL1600DVIEnumEnum,
    ): Promise<ErrorType | null>;
  }
}
export default function createWriteDviOf1600Info<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
  dviInfoBytes: number[] | Buffer,
  dviInfo: MCTRL1600DVIEnumEnum,
): Request<Broadcast> {
  if (dviInfoBytes.length !== AddressMapping.DVIOf1600InfoOccupancy)
    throw new TypeError(`Invalid buffer size: ${dviInfoBytes.length}`);
  let dVIOf1600InfoAddr: number;
  dVIOf1600InfoAddr = (() => {
    switch (dviInfo) {
      case MCTRL1600DVIEnumEnum.DVI1:
        return AddressMapping.DVIOf1600InfoAddr;
      case MCTRL1600DVIEnumEnum.DVI2:
        return AddressMapping.DVIOf1600InfoAddr + 10;
      case MCTRL1600DVIEnumEnum.DVI3:
        return AddressMapping.DVIOf1600InfoAddr + 20;
      case MCTRL1600DVIEnumEnum.DVI4:
        return AddressMapping.DVIOf1600InfoAddr + 30;
      default:
        return AddressMapping.DVIOf1600InfoAddr;
    }
  })();
  let num: number = (dVIOf1600InfoAddr >>> 16) & 65535;
  let num2: number = dVIOf1600InfoAddr & 65535;
  const req = new Request(dviInfoBytes, bBroadcast, 'WriteDviOf1600Info');
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.WriteDviOf1600Info = async function WriteDviOf1600Info(
  this: Session,
  addr: number,
  bBroadcast: boolean,
  dviInfoBytes: number[] | Buffer,
  dviInfo: MCTRL1600DVIEnumEnum,
): Promise<void> {
  const req = createWriteDviOf1600Info(addr, bBroadcast, dviInfoBytes, dviInfo);
  await this.connection.send(req);
};
Session.prototype.tryWriteDviOf1600Info = async function tryWriteDviOf1600Info(
  this: Session,
  addr: number,
  dviInfoBytes: number[] | Buffer,
  dviInfo: MCTRL1600DVIEnumEnum,
): Promise<ErrorType | null> {
  const req = createWriteDviOf1600Info(addr, false, dviInfoBytes, dviInfo);
  return (await this.connection.trySend(req))?.ack ?? null;
};
