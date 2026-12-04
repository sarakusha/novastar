import { encodeUIntLE, ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import { CardTypeEnum } from '../CardType';
declare module '@novastar/codec' {
  interface API {
    SetDistributeNumberOfCardOrScanBoardInPort(
      addr: number,
      portAddr: number,
      distributeAddr: number,
      bBroadcast: boolean,
      number: number,
      portIndex: number,
      cardType: CardTypeEnum,
    ): Promise<void>;
    trySetDistributeNumberOfCardOrScanBoardInPort(
      addr: number,
      portAddr: number,
      distributeAddr: number,
      number: number,
      portIndex: number,
      cardType: CardTypeEnum,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetDistributeNumberOfCardOrScanBoardInPort<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  distributeAddr: number,
  bBroadcast: Broadcast,
  number: number,
  portIndex: number,
  cardType: CardTypeEnum,
): Request<Broadcast> {
  const $data = encodeUIntLE(number, AddressMapping.DistributeNumberOfCardOrBoardInPortOccupancy);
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
  const req = new Request($data, bBroadcast, 'SetDistributeNumberOfCardOrScanBoardInPort');
  req.destination = addr;
  req.deviceType = 3;
  req.port = portAddr;
  req.rcvIndex = distributeAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetDistributeNumberOfCardOrScanBoardInPort =
  async function SetDistributeNumberOfCardOrScanBoardInPort(
    this: Session,
    addr: number,
    portAddr: number,
    distributeAddr: number,
    bBroadcast: boolean,
    number: number,
    portIndex: number,
    cardType: CardTypeEnum,
  ): Promise<void> {
    const req = createSetDistributeNumberOfCardOrScanBoardInPort(
      addr,
      portAddr,
      distributeAddr,
      bBroadcast,
      number,
      portIndex,
      cardType,
    );
    await this.connection.send(req);
  };
Session.prototype.trySetDistributeNumberOfCardOrScanBoardInPort =
  async function trySetDistributeNumberOfCardOrScanBoardInPort(
    this: Session,
    addr: number,
    portAddr: number,
    distributeAddr: number,
    number: number,
    portIndex: number,
    cardType: CardTypeEnum,
  ): Promise<ErrorType | null> {
    const req = createSetDistributeNumberOfCardOrScanBoardInPort(
      addr,
      portAddr,
      distributeAddr,
      false,
      number,
      portIndex,
      cardType,
    );
    return (await this.connection.trySend(req))?.ack ?? null;
  };
