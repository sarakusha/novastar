import { encodeUIntLE, ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import { CardTypeEnum } from '../CardType';
declare module '@novastar/codec' {
  interface API {
    SetNumberOfCardOrScanBoardInPort(
      addr: number,
      bBroadcast: boolean,
      number: number,
      portIndex: number,
      cardType: CardTypeEnum,
    ): Promise<void>;
    trySetNumberOfCardOrScanBoardInPort(
      addr: number,
      number: number,
      portIndex: number,
      cardType: CardTypeEnum,
    ): Promise<ErrorType | null>;
  }
}
export default function createSetNumberOfCardOrScanBoardInPort<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
  number: number,
  portIndex: number,
  cardType: CardTypeEnum,
): Request<Broadcast> {
  const $data = encodeUIntLE(number, AddressMapping.NumberOfCardOrBoardInPortOccupancy);
  let num: number;
  let num2: number;
  if (portIndex < AddressMapping.New16PortOccupancy) {
    num =
      (((AddressMapping.NumberOfCardOrBoardInPortAddr +
        (Math.imul(portIndex, AddressMapping.NumOfCardAndBoardInPortOccupancy) | 0) +
        (Math.imul(cardType | 0, AddressMapping.NumberOfCardOrBoardInPortOccupancy) | 0)) |
        0) >>
        16) &
      65535;
    num2 =
      ((AddressMapping.NumberOfCardOrBoardInPortAddr +
        (Math.imul(portIndex, AddressMapping.NumOfCardAndBoardInPortOccupancy) | 0) +
        (Math.imul(cardType | 0, AddressMapping.NumberOfCardOrBoardInPortOccupancy) | 0)) |
        0) &
      65535;
  } else {
    portIndex = (portIndex - 8) | 0;
    num =
      (((AddressMapping.NumberOfCardOrBoardInPort16Addr +
        (Math.imul(portIndex, AddressMapping.NumOfCardAndBoardInPortOccupancy) | 0) +
        (Math.imul(cardType | 0, AddressMapping.NumberOfCardOrBoardInPortOccupancy) | 0)) |
        0) >>
        16) &
      65535;
    num2 =
      ((AddressMapping.NumberOfCardOrBoardInPort16Addr +
        (Math.imul(portIndex, AddressMapping.NumOfCardAndBoardInPortOccupancy) | 0) +
        (Math.imul(cardType | 0, AddressMapping.NumberOfCardOrBoardInPortOccupancy) | 0)) |
        0) &
      65535;
  }
  const req = new Request($data, bBroadcast, 'SetNumberOfCardOrScanBoardInPort');
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.SetNumberOfCardOrScanBoardInPort =
  async function SetNumberOfCardOrScanBoardInPort(
    this: Session,
    addr: number,
    bBroadcast: boolean,
    number: number,
    portIndex: number,
    cardType: CardTypeEnum,
  ): Promise<void> {
    const req = createSetNumberOfCardOrScanBoardInPort(
      addr,
      bBroadcast,
      number,
      portIndex,
      cardType,
    );
    await this.connection.send(req);
  };
Session.prototype.trySetNumberOfCardOrScanBoardInPort =
  async function trySetNumberOfCardOrScanBoardInPort(
    this: Session,
    addr: number,
    number: number,
    portIndex: number,
    cardType: CardTypeEnum,
  ): Promise<ErrorType | null> {
    const req = createSetNumberOfCardOrScanBoardInPort(addr, false, number, portIndex, cardType);
    return (await this.connection.trySend(req))?.ack ?? null;
  };
