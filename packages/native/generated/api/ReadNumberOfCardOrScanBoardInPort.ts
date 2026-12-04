import { decodeUIntLE, Packet, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import { CardTypeEnum } from '../CardType';
declare module '@novastar/codec' {
  interface API {
    ReadNumberOfCardOrScanBoardInPort(
      addr: number,
      portIndex: number,
      cardType: CardTypeEnum,
    ): Promise<number>;
    tryReadNumberOfCardOrScanBoardInPort(
      addr: number,
      portIndex: number,
      cardType: CardTypeEnum,
    ): Promise<Packet | null>;
  }
}
export default function createReadNumberOfCardOrScanBoardInPort(
  addr: number,
  portIndex: number,
  cardType: CardTypeEnum,
): Request {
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
  const req = new Request(
    AddressMapping.NumberOfCardOrBoardInPortOccupancy,
    'ReadNumberOfCardOrScanBoardInPort',
  );
  req.destination = addr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.ReadNumberOfCardOrScanBoardInPort =
  async function ReadNumberOfCardOrScanBoardInPort(
    this: Session,
    addr: number,
    portIndex: number,
    cardType: CardTypeEnum,
  ): Promise<number> {
    const req = createReadNumberOfCardOrScanBoardInPort(addr, portIndex, cardType);
    return decodeUIntLE(await this.connection.send(req));
  };
Session.prototype.tryReadNumberOfCardOrScanBoardInPort =
  async function tryReadNumberOfCardOrScanBoardInPort(
    this: Session,
    addr: number,
    portIndex: number,
    cardType: CardTypeEnum,
  ): Promise<Packet | null> {
    const req = createReadNumberOfCardOrScanBoardInPort(addr, portIndex, cardType);
    return this.connection.trySend(req);
  };
