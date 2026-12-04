import { Packet, Request, Session } from '@novastar/codec';
import AddressMappingScanner from '../AddressMappingScanner';
declare module '@novastar/codec' {
  interface API {
    ReadCorrectThresholdInfo(tGScanPostion: {
      PortIndex: number;
      ScanIndex: number;
      SenderIndex: number;
    }): Promise<Buffer>;
    tryReadCorrectThresholdInfo(tGScanPostion: {
      PortIndex: number;
      ScanIndex: number;
      SenderIndex: number;
    }): Promise<Packet | null>;
  }
}
export default function createReadCorrectThresholdInfo(tGScanPostion: {
  PortIndex: number;
  ScanIndex: number;
  SenderIndex: number;
}): Request {
  const req = new Request(
    AddressMappingScanner.Scanner_CorrectionThresholdBaseAddr_length,
    'ReadCorrectThresholdInfo',
  );
  req.destination = tGScanPostion.SenderIndex;
  req.deviceType = 1;
  req.port = tGScanPostion.PortIndex;
  req.rcvIndex = tGScanPostion.ScanIndex;
  req.address = AddressMappingScanner.Scanner_CorrectionThresholdBaseAddr;
  return req;
}
Session.prototype.ReadCorrectThresholdInfo = async function ReadCorrectThresholdInfo(
  this: Session,
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
): Promise<Buffer> {
  const req = createReadCorrectThresholdInfo(tGScanPostion);
  return (await this.connection.send(req)).data;
};
Session.prototype.tryReadCorrectThresholdInfo = async function tryReadCorrectThresholdInfo(
  this: Session,
  tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  },
): Promise<Packet | null> {
  const req = createReadCorrectThresholdInfo(tGScanPostion);
  return this.connection.trySend(req);
};
