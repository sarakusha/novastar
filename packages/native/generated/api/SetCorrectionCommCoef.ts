import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMappingScanner from '../AddressMappingScanner';
declare module '@novastar/codec' {
  interface API {
    SetCorrectionCommCoef(
      tGScanPostion: {
        PortIndex: number;
        ScanIndex: number;
        SenderIndex: number;
      },
      bBroadcast: boolean,
      data: number[] | Buffer,
    ): Promise<void>;
    trySetCorrectionCommCoef(
      tGScanPostion: {
        PortIndex: number;
        ScanIndex: number;
        SenderIndex: number;
      },
      data: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetCorrectionCommCoef<Broadcast extends boolean>(
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  bBroadcast: Broadcast,
  data: number[] | Buffer,
): Request<Broadcast> {
  if (data.length !== AddressMappingScanner.Scanner_CorrectionCommCoefAddr_length)
    throw new TypeError(`Invalid buffer size: ${data.length}`);
  const req = new Request(data, bBroadcast, 'SetCorrectionCommCoef');
  req.destination = tGScanPostion.SenderIndex;
  req.deviceType = 1;
  req.port = tGScanPostion.PortIndex;
  req.rcvIndex = tGScanPostion.ScanIndex;
  req.address = AddressMappingScanner.Scanner_CorrectionCommCoefAddr;
  return req;
}
Session.prototype.SetCorrectionCommCoef = async function SetCorrectionCommCoef(
  this: Session,
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  bBroadcast: boolean,
  data: number[] | Buffer,
): Promise<void> {
  const req = createSetCorrectionCommCoef(tGScanPostion, bBroadcast, data);
  await this.connection.send(req);
};
Session.prototype.trySetCorrectionCommCoef = async function trySetCorrectionCommCoef(
  this: Session,
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  data: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetCorrectionCommCoef(tGScanPostion, false, data);
  return (await this.connection.trySend(req))?.ack ?? null;
};
