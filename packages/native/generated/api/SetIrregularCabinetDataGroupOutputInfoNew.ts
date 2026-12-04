import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetIrregularCabinetDataGroupOutputInfoNew(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      data: number[] | Buffer,
    ): Promise<void>;
    trySetIrregularCabinetDataGroupOutputInfoNew(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      data: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetIrregularCabinetDataGroupOutputInfoNew<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  data: number[] | Buffer,
): Request<Broadcast> {
  const req = new Request(data, bBroadcast, 'SetIrregularCabinetDataGroupOutputInfoNew');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMapping.IrRegular_DataGroupOutputInfoAddrNew;
  return req;
}
Session.prototype.SetIrregularCabinetDataGroupOutputInfoNew =
  async function SetIrregularCabinetDataGroupOutputInfoNew(
    this: Session,
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = createSetIrregularCabinetDataGroupOutputInfoNew(
      addr,
      portAddr,
      scanBoardAddr,
      bBroadcast,
      data,
    );
    await this.connection.send(req);
  };
Session.prototype.trySetIrregularCabinetDataGroupOutputInfoNew =
  async function trySetIrregularCabinetDataGroupOutputInfoNew(
    this: Session,
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    data: number[] | Buffer,
  ): Promise<ErrorType | null> {
    const req = createSetIrregularCabinetDataGroupOutputInfoNew(
      addr,
      portAddr,
      scanBoardAddr,
      false,
      data,
    );
    return (await this.connection.trySend(req))?.ack ?? null;
  };
