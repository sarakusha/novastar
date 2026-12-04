import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMappingScanner from '../AddressMappingScanner';
declare module '@novastar/codec' {
  interface API {
    SetCorrectPaintThresholdValue(
      tGScanPostion: {
        PortIndex: number;
        ScanIndex: number;
        SenderIndex: number;
      },
      bBroadcast: boolean,
      data: number[] | Buffer,
    ): Promise<void>;
    trySetCorrectPaintThresholdValue(
      tGScanPostion: {
        PortIndex: number;
        ScanIndex: number;
        SenderIndex: number;
      },
      data: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetCorrectPaintThresholdValue<Broadcast extends boolean>(
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  bBroadcast: Broadcast,
  data: number[] | Buffer,
): Request<Broadcast> {
  if (data.length !== AddressMappingScanner.Scanner_CorrectPaintThresholdValueAddr_length)
    throw new TypeError(`Invalid buffer size: ${data.length}`);
  const req = new Request(data, bBroadcast, 'SetCorrectPaintThresholdValue');
  req.destination = tGScanPostion.SenderIndex;
  req.deviceType = 1;
  req.port = tGScanPostion.PortIndex;
  req.rcvIndex = tGScanPostion.ScanIndex;
  req.address = AddressMappingScanner.Scanner_CorrectPaintThresholdValueAddr;
  return req;
}
Session.prototype.SetCorrectPaintThresholdValue = async function SetCorrectPaintThresholdValue(
  this: Session,
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  bBroadcast: boolean,
  data: number[] | Buffer,
): Promise<void> {
  const req = createSetCorrectPaintThresholdValue(tGScanPostion, bBroadcast, data);
  await this.connection.send(req);
};
Session.prototype.trySetCorrectPaintThresholdValue =
  async function trySetCorrectPaintThresholdValue(
    this: Session,
    tGScanPostion: {
      PortIndex: number;
      ScanIndex: number;
      SenderIndex: number;
    },
    data: number[] | Buffer,
  ): Promise<ErrorType | null> {
    const req = createSetCorrectPaintThresholdValue(tGScanPostion, false, data);
    return (await this.connection.trySend(req))?.ack ?? null;
  };
