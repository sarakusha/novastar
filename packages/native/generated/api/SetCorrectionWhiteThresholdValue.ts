import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMappingScanner from '../AddressMappingScanner';
declare module '@novastar/codec' {
  interface API {
    SetCorrectionWhiteThresholdValue(
      tGScanPostion: {
        PortIndex: number;
        ScanIndex: number;
        SenderIndex: number;
      },
      bBroadcast: boolean,
      data: number[] | Buffer,
    ): Promise<void>;
    trySetCorrectionWhiteThresholdValue(
      tGScanPostion: {
        PortIndex: number;
        ScanIndex: number;
        SenderIndex: number;
      },
      data: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetCorrectionWhiteThresholdValue<Broadcast extends boolean>(
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  bBroadcast: Broadcast,
  data: number[] | Buffer,
): Request<Broadcast> {
  if (data.length !== AddressMappingScanner.Scanner_CorrectionWhiteThresholdValueAddr_length)
    throw new TypeError(`Invalid buffer size: ${data.length}`);
  const req = new Request(data, bBroadcast, 'SetCorrectionWhiteThresholdValue');
  req.destination = tGScanPostion.SenderIndex;
  req.deviceType = 1;
  req.port = tGScanPostion.PortIndex;
  req.rcvIndex = tGScanPostion.ScanIndex;
  req.address = AddressMappingScanner.Scanner_CorrectionWhiteThresholdValueAddr;
  return req;
}
Session.prototype.SetCorrectionWhiteThresholdValue =
  async function SetCorrectionWhiteThresholdValue(
    this: Session,
    tGScanPostion: {
      PortIndex: number;
      ScanIndex: number;
      SenderIndex: number;
    },
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = createSetCorrectionWhiteThresholdValue(tGScanPostion, bBroadcast, data);
    await this.connection.send(req);
  };
Session.prototype.trySetCorrectionWhiteThresholdValue =
  async function trySetCorrectionWhiteThresholdValue(
    this: Session,
    tGScanPostion: {
      PortIndex: number;
      ScanIndex: number;
      SenderIndex: number;
    },
    data: number[] | Buffer,
  ): Promise<ErrorType | null> {
    const req = createSetCorrectionWhiteThresholdValue(tGScanPostion, false, data);
    return (await this.connection.trySend(req))?.ack ?? null;
  };
