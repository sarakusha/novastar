import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import { MCTRL1600DVIEnumEnum } from '../MCTRL1600DVIEnum';
declare module '@novastar/codec' {
  interface API {
    WriteDVIWHOf1600Info(
      addr: number,
      bBroadcast: boolean,
      offSetof3DMode1: number,
      offSetof3DMode2: number,
      dviInfo: number,
    ): Promise<void>;
    tryWriteDVIWHOf1600Info(
      addr: number,
      offSetof3DMode1: number,
      offSetof3DMode2: number,
      dviInfo: number,
    ): Promise<ErrorType | null>;
  }
}
export default function createWriteDVIWHOf1600Info<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
  offSetof3DMode1: number,
  offSetof3DMode2: number,
  dviInfo: number,
): Request<Broadcast> {
  let dVIRightStartInfoAddr: number;
  dVIRightStartInfoAddr = (() => {
    switch (dviInfo) {
      case MCTRL1600DVIEnumEnum.DVI2:
        return AddressMapping.DVIRightStartInfoAddr;
      case MCTRL1600DVIEnumEnum.DVI3:
        return AddressMapping.DVIRightStartInfoAddr + 2;
      case MCTRL1600DVIEnumEnum.DVI4:
        return AddressMapping.DVIRightStartInfoAddr + 4;
      case 4:
        return AddressMapping.DVIRightStartInfoAddr + 6;
      default:
        return AddressMapping.DVIRightStartInfoAddr;
    }
  })();
  let num: number = (dVIRightStartInfoAddr >>> 16) & 65535;
  let num2: number = dVIRightStartInfoAddr & 65535;
  const req = new Request([offSetof3DMode1, offSetof3DMode2], bBroadcast, 'WriteDVIWHOf1600Info');
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.WriteDVIWHOf1600Info = async function WriteDVIWHOf1600Info(
  this: Session,
  addr: number,
  bBroadcast: boolean,
  offSetof3DMode1: number,
  offSetof3DMode2: number,
  dviInfo: number,
): Promise<void> {
  const req = createWriteDVIWHOf1600Info(
    addr,
    bBroadcast,
    offSetof3DMode1,
    offSetof3DMode2,
    dviInfo,
  );
  await this.connection.send(req);
};
Session.prototype.tryWriteDVIWHOf1600Info = async function tryWriteDVIWHOf1600Info(
  this: Session,
  addr: number,
  offSetof3DMode1: number,
  offSetof3DMode2: number,
  dviInfo: number,
): Promise<ErrorType | null> {
  const req = createWriteDVIWHOf1600Info(addr, false, offSetof3DMode1, offSetof3DMode2, dviInfo);
  return (await this.connection.trySend(req))?.ack ?? null;
};
