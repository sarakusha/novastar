import { ErrorType, Request, Session } from '@novastar/codec';
declare module '@novastar/codec' {
  interface API {
    SetAdditionalFunParam(
      tGScanPostion: {
        PortIndex: number;
        ScanIndex: number;
        SenderIndex: number;
      },
      bBroadcast: boolean,
      data: number[] | Buffer,
    ): Promise<void>;
    trySetAdditionalFunParam(
      tGScanPostion: {
        PortIndex: number;
        ScanIndex: number;
        SenderIndex: number;
      },
      data: number[] | Buffer,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetAdditionalFunParam<Broadcast extends boolean>(
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  bBroadcast: Broadcast,
  data: number[] | Buffer,
): Request<Broadcast> {
  const req = new Request(data, bBroadcast, 'SetAdditionalFunParam');
  req.destination = tGScanPostion.SenderIndex;
  req.deviceType = 1;
  req.port = tGScanPostion.PortIndex;
  req.rcvIndex = tGScanPostion.ScanIndex;
  req.address = 33555811;
  return req;
}
Session.prototype.SetAdditionalFunParam = async function SetAdditionalFunParam(
  this: Session,
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  bBroadcast: boolean,
  data: number[] | Buffer,
): Promise<void> {
  const req = createSetAdditionalFunParam(tGScanPostion, bBroadcast, data);
  await this.connection.send(req);
};
Session.prototype.trySetAdditionalFunParam = async function trySetAdditionalFunParam(
  this: Session,
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
  data: number[] | Buffer,
): Promise<ErrorType | null> {
  const req = createSetAdditionalFunParam(tGScanPostion, false, data);
  return (await this.connection.trySend(req))?.ack ?? null;
};
