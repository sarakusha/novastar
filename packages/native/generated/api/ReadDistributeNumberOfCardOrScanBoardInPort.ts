import { decodeUIntLE, Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import { CardTypeEnum } from '../CardType';
declare module '@novastar/codec' {
  interface API {
    ReadDistributeNumberOfCardOrScanBoardInPort(
      addr: number,
      portAddr: number,
      distributeAddr: number,
      portIndex: number,
      cardType: CardTypeEnum,
    ): Promise<number>;
    tryReadDistributeNumberOfCardOrScanBoardInPort(
      addr: number,
      portAddr: number,
      distributeAddr: number,
      portIndex: number,
      cardType: CardTypeEnum,
    ): Promise<Packet | null>;
  }
}
export default function createReadDistributeNumberOfCardOrScanBoardInPort(
  addr: number,
  portAddr: number,
  distributeAddr: number,
  portIndex: number,
  cardType: CardTypeEnum,
): Request {
  let num: number;
  let num2: number;
  portIndex = (portIndex % 8) | 0;
  if (portIndex > 3) {
    portIndex = (portIndex - 4) | 0;
    num =
      (((AddressMapping.DistributeNumberOfCardOrBoardInPortAddr +
        (Math.imul(portIndex, AddressMapping.DistributeNumOfCardAndBoardInPortOccupancy) | 0) +
        AddressMapping.DistributePortAddr +
        (Math.imul(cardType | 0, AddressMapping.DistributeNumberOfCardOrBoardInPortOccupancy) |
          0)) |
        0) >>
        16) &
      65535;
    num2 =
      ((((AddressMapping.DistributeNumberOfCardOrBoardInPortAddr +
        AddressMapping.DistributePortAddr) >>>
        0) +
        (Math.imul(portIndex, AddressMapping.DistributeNumOfCardAndBoardInPortOccupancy) | 0) +
        (Math.imul(cardType | 0, AddressMapping.DistributeNumberOfCardOrBoardInPortOccupancy) |
          0)) |
        0) &
      65535;
  } else {
    num =
      (((AddressMapping.DistributeNumberOfCardOrBoardInPortAddr +
        (Math.imul(portIndex, AddressMapping.DistributeNumOfCardAndBoardInPortOccupancy) | 0) +
        (Math.imul(cardType | 0, AddressMapping.DistributeNumberOfCardOrBoardInPortOccupancy) |
          0)) |
        0) >>
        16) &
      65535;
    num2 =
      ((AddressMapping.DistributeNumberOfCardOrBoardInPortAddr +
        (Math.imul(portIndex, AddressMapping.DistributeNumOfCardAndBoardInPortOccupancy) | 0) +
        (Math.imul(cardType | 0, AddressMapping.DistributeNumberOfCardOrBoardInPortOccupancy) |
          0)) |
        0) &
      65535;
  }
  const req = new Request(
    AddressMapping.DistributeNumberOfCardOrBoardInPortOccupancy,
    'ReadDistributeNumberOfCardOrScanBoardInPort',
  );
  req.destination = addr;
  req.deviceType = 3;
  req.port = portAddr;
  req.rcvIndex = distributeAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.ReadDistributeNumberOfCardOrScanBoardInPort =
  async function ReadDistributeNumberOfCardOrScanBoardInPort(
    this: Session,
    addr: number,
    portAddr: number,
    distributeAddr: number,
    portIndex: number,
    cardType: CardTypeEnum,
  ): Promise<number> {
    const req = createReadDistributeNumberOfCardOrScanBoardInPort(
      addr,
      portAddr,
      distributeAddr,
      portIndex,
      cardType,
    );
    return decodeUIntLE(await this.connection.send(req));
  };
Session.prototype.tryReadDistributeNumberOfCardOrScanBoardInPort =
  async function tryReadDistributeNumberOfCardOrScanBoardInPort(
    this: Session,
    addr: number,
    portAddr: number,
    distributeAddr: number,
    portIndex: number,
    cardType: CardTypeEnum,
  ): Promise<Packet | null> {
    const req = createReadDistributeNumberOfCardOrScanBoardInPort(
      addr,
      portAddr,
      distributeAddr,
      portIndex,
      cardType,
    );
    return this.connection.trySend(req);
  };
