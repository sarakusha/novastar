import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetScanner_MutiChipRamD_100(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      mutiChipRamD_100: number[] | Buffer,
    ): Promise<void>;
    trySetScanner_MutiChipRamD_100(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      mutiChipRamD_100: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetScanner_MutiChipRamD_100<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  mutiChipRamD_100: number[] | Buffer,
): Request<Broadcast> {
  const req = new Request(mutiChipRamD_100, bBroadcast, 'SetScanner_MutiChipRamD_100');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMapping.Scanner_MutiChipRamD_100Addr;
  return req;
}
Session.prototype.SetScanner_MutiChipRamD_100 = async function SetScanner_MutiChipRamD_100(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  mutiChipRamD_100: number[] | Buffer,
): Promise<void> {
  const req = createSetScanner_MutiChipRamD_100(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    mutiChipRamD_100,
  );
  await this.connection.send(req);
};
Session.prototype.trySetScanner_MutiChipRamD_100 = async function trySetScanner_MutiChipRamD_100(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  mutiChipRamD_100: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetScanner_MutiChipRamD_100(
    addr,
    portAddr,
    scanBoardAddr,
    false,
    mutiChipRamD_100,
  );
  return (await this.connection.trySend(req))?.ack ?? null;
};
