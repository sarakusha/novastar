import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMappingScanner from '../AddressMappingScanner';
declare module '@novastar/codec' {
  interface API {
    SetWhiteBrightValue(
      tGScanPostion: {
        PortIndex: number;
        ScanIndex: number;
        SenderIndex: number;
      },
      bBroadcast: boolean,
      data: number[] | Buffer,
    ): Promise<void>;
    trySetWhiteBrightValue(
      tGScanPostion: {
        PortIndex: number;
        ScanIndex: number;
        SenderIndex: number;
      },
      data: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetWhiteBrightValue<Broadcast extends boolean>(
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  bBroadcast: Broadcast,
  data: number[] | Buffer,
): Request<Broadcast> {
  const req = new Request(data, bBroadcast, 'SetWhiteBrightValue');
  req.destination = tGScanPostion.SenderIndex;
  req.deviceType = 1;
  req.port = tGScanPostion.PortIndex;
  req.rcvIndex = tGScanPostion.ScanIndex;
  req.address = AddressMappingScanner.Scanner_WhiteBrightAddr;
  return req;
}
Session.prototype.SetWhiteBrightValue = async function SetWhiteBrightValue(
  this: Session,
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  bBroadcast: boolean,
  data: number[] | Buffer,
): Promise<void> {
  const req = createSetWhiteBrightValue(tGScanPostion, bBroadcast, data);
  await this.connection.send(req);
};
Session.prototype.trySetWhiteBrightValue = async function trySetWhiteBrightValue(
  this: Session,
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  data: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetWhiteBrightValue(tGScanPostion, false, data);
  return (await this.connection.trySend(req))?.ack ?? null;
};
