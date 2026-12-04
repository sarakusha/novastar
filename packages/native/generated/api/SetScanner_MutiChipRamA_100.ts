import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetScanner_MutiChipRamA_100(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      bBroadcast: boolean,
      mutiChipRamA_100: number[] | Buffer,
    ): Promise<void>;
    trySetScanner_MutiChipRamA_100(
      addr: number,
      portAddr: number,
      scanBoardAddr: number,
      mutiChipRamA_100: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetScanner_MutiChipRamA_100<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: Broadcast,
  mutiChipRamA_100: number[] | Buffer,
): Request<Broadcast> {
  const req = new Request(mutiChipRamA_100, bBroadcast, 'SetScanner_MutiChipRamA_100');
  req.destination = addr;
  req.deviceType = 1;
  req.port = portAddr;
  req.rcvIndex = scanBoardAddr;
  req.address = AddressMapping.Scanner_MutiChipRamA_100Addr;
  return req;
}
Session.prototype.SetScanner_MutiChipRamA_100 = async function SetScanner_MutiChipRamA_100(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  bBroadcast: boolean,
  mutiChipRamA_100: number[] | Buffer,
): Promise<void> {
  const req = createSetScanner_MutiChipRamA_100(
    addr,
    portAddr,
    scanBoardAddr,
    bBroadcast,
    mutiChipRamA_100,
  );
  await this.connection.send(req);
};
Session.prototype.trySetScanner_MutiChipRamA_100 = async function trySetScanner_MutiChipRamA_100(
  this: Session,
  addr: number,
  portAddr: number,
  scanBoardAddr: number,
  mutiChipRamA_100: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetScanner_MutiChipRamA_100(
    addr,
    portAddr,
    scanBoardAddr,
    false,
    mutiChipRamA_100,
  );
  return (await this.connection.trySend(req))?.ack ?? null;
};
