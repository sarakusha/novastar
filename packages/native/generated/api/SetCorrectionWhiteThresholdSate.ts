import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMappingScanner from '../AddressMappingScanner';
declare module '@novastar/codec' {
  interface API {
    SetCorrectionWhiteThresholdSate(
      tGScanPostion: {
        PortIndex: number;
        ScanIndex: number;
        SenderIndex: number;
      },
      bBroadcast: boolean,
      data: number[] | Buffer,
    ): Promise<void>;
    trySetCorrectionWhiteThresholdSate(
      tGScanPostion: {
        PortIndex: number;
        ScanIndex: number;
        SenderIndex: number;
      },
      data: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetCorrectionWhiteThresholdSate<Broadcast extends boolean>(
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  bBroadcast: Broadcast,
  data: number[] | Buffer,
): Request<Broadcast> {
  if (data.length !== AddressMappingScanner.Scanner_Dynamic_ColorMode_length)
    throw new TypeError(`Invalid buffer size: ${data.length}`);
  const req = new Request(data, bBroadcast, 'SetCorrectionWhiteThresholdSate');
  req.destination = tGScanPostion.SenderIndex;
  req.deviceType = 1;
  req.port = tGScanPostion.PortIndex;
  req.rcvIndex = tGScanPostion.ScanIndex;
  req.address = AddressMappingScanner.Scanner_Dynamic_ColorModeAddr;
  return req;
}
Session.prototype.SetCorrectionWhiteThresholdSate = async function SetCorrectionWhiteThresholdSate(
  this: Session,
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  bBroadcast: boolean,
  data: number[] | Buffer,
): Promise<void> {
  const req = createSetCorrectionWhiteThresholdSate(tGScanPostion, bBroadcast, data);
  await this.connection.send(req);
};
Session.prototype.trySetCorrectionWhiteThresholdSate =
  async function trySetCorrectionWhiteThresholdSate(
    this: Session,
    tGScanPostion: {
      PortIndex: number;
      ScanIndex: number;
      SenderIndex: number;
    },
    data: number[] | Buffer,
  ): Promise<ErrorType | null> {
    const req = createSetCorrectionWhiteThresholdSate(tGScanPostion, false, data);
    return (await this.connection.trySend(req))?.ack ?? null;
  };
