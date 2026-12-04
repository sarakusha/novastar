import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMappingScanner from '../AddressMappingScanner';
declare module '@novastar/codec' {
  interface API {
    SetCorrectionThresholdState(
      tGScanPostion: {
        PortIndex: number;
        ScanIndex: number;
        SenderIndex: number;
      },
      bBroadcast: boolean,
      data: number[] | Buffer,
    ): Promise<void>;
    trySetCorrectionThresholdState(
      tGScanPostion: {
        PortIndex: number;
        ScanIndex: number;
        SenderIndex: number;
      },
      data: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetCorrectionThresholdState<Broadcast extends boolean>(
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  bBroadcast: Broadcast,
  data: number[] | Buffer,
): Request<Broadcast> {
  if (data.length !== AddressMappingScanner.Scanner_CorrectionThresholdStateAddr_length)
    throw new TypeError(`Invalid buffer size: ${data.length}`);
  const req = new Request(data, bBroadcast, 'SetCorrectionThresholdState');
  req.destination = tGScanPostion.SenderIndex;
  req.deviceType = 1;
  req.port = tGScanPostion.PortIndex;
  req.rcvIndex = tGScanPostion.ScanIndex;
  req.address = AddressMappingScanner.Scanner_CorrectionThresholdStateAddr;
  return req;
}
Session.prototype.SetCorrectionThresholdState = async function SetCorrectionThresholdState(
  this: Session,
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  bBroadcast: boolean,
  data: number[] | Buffer,
): Promise<void> {
  const req = createSetCorrectionThresholdState(tGScanPostion, bBroadcast, data);
  await this.connection.send(req);
};
Session.prototype.trySetCorrectionThresholdState = async function trySetCorrectionThresholdState(
  this: Session,
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  data: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetCorrectionThresholdState(tGScanPostion, false, data);
  return (await this.connection.trySend(req))?.ack ?? null;
};
