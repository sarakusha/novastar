import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMappingScanner from '../AddressMappingScanner';
declare module '@novastar/codec' {
  interface API {
    SetCorrectionThresholdGamma(
      tGScanPostion: {
        PortIndex: number;
        ScanIndex: number;
        SenderIndex: number;
      },
      bBroadcast: boolean,
      data: number[] | Buffer,
    ): Promise<void>;
    trySetCorrectionThresholdGamma(
      tGScanPostion: {
        PortIndex: number;
        ScanIndex: number;
        SenderIndex: number;
      },
      data: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetCorrectionThresholdGamma<Broadcast extends boolean>(
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  bBroadcast: Broadcast,
  data: number[] | Buffer,
): Request<Broadcast> {
  if (data.length !== AddressMappingScanner.Scanner_CorrectionThresholdGammaAddr_length)
    throw new TypeError(`Invalid buffer size: ${data.length}`);
  const req = new Request(data, bBroadcast, 'SetCorrectionThresholdGamma');
  req.destination = tGScanPostion.SenderIndex;
  req.deviceType = 1;
  req.port = tGScanPostion.PortIndex;
  req.rcvIndex = tGScanPostion.ScanIndex;
  req.address = AddressMappingScanner.Scanner_CorrectionThresholdGammaAddr;
  return req;
}
Session.prototype.SetCorrectionThresholdGamma = async function SetCorrectionThresholdGamma(
  this: Session,
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  bBroadcast: boolean,
  data: number[] | Buffer,
): Promise<void> {
  const req = createSetCorrectionThresholdGamma(tGScanPostion, bBroadcast, data);
  await this.connection.send(req);
};
Session.prototype.trySetCorrectionThresholdGamma = async function trySetCorrectionThresholdGamma(
  this: Session,
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  data: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetCorrectionThresholdGamma(tGScanPostion, false, data);
  return (await this.connection.trySend(req))?.ack ?? null;
};
