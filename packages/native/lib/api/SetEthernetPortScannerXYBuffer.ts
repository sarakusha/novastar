import { ErrorType, Request, ResponseError, Session, TimeoutError } from '@novastar/codec';
import AddressMapping from '../../generated/AddressMapping';
import SystemAddress from '../../generated/SystemAddress';

declare module '@novastar/codec' {
  interface API {
    /** Write an entire port's 4096-byte position table. Sender and port indices are zero-based. */
    SetEthernetPortScannerXYBuffer(
      sender: number,
      broadcast: boolean,
      port: number,
      data: Buffer,
    ): Promise<void>;
    /** Return the device's acknowledgement code or null on timeout for a position table write. */
    trySetEthernetPortScannerXYBuffer(
      sender: number,
      port: number,
      data: Buffer,
    ): Promise<ErrorType | null>;
  }
}

/**
 * Create the buffer equivalent of TGProtocolParser.SetEthernetPortScannerXY's file overload
 * in Nova.Equipment.Protocol.TGProtocol.dll. Each of the 1024 entries is X then Y in LE16 pixels.
 * The sender stores the table for the specified zero-based Ethernet port. A false broadcast flag
 * waits for acknowledgements when the resulting request is sent. No hardware I/O occurs here.
 */
export default function createSetEthernetPortScannerXYBuffer<B extends boolean>(
  sender: number,
  broadcast: B,
  port: number,
  data: Buffer,
): Request<B> {
  if (
    !Number.isInteger(sender) ||
    sender < 0 ||
    sender > SystemAddress.SENDER_BROADCAST_ADDRESS ||
    !Number.isInteger(port) ||
    port < 0 ||
    port >= SystemAddress.PORT_BROADCAST_ADDRESS
  )
    throw new RangeError('Invalid sender or Ethernet port index');
  if (!Buffer.isBuffer(data) || data.length !== AddressMapping.EthernetPortOccupancy)
    throw new RangeError('Invalid Ethernet port scanner position table length');
  const req = new Request(data, broadcast, 'SetEthernetPortScannerXYBuffer');
  req.destination = sender;
  req.address =
    AddressMapping.EthernetPortScannerXAddr + port * AddressMapping.EthernetPortOccupancy;
  return req;
}

Session.prototype.SetEthernetPortScannerXYBuffer = async function (
  sender: number,
  broadcast: boolean,
  port: number,
  data: Buffer,
) {
  await this.connection.send(createSetEthernetPortScannerXYBuffer(sender, broadcast, port, data));
};
Session.prototype.trySetEthernetPortScannerXYBuffer = async function (
  sender: number,
  port: number,
  data: Buffer,
) {
  try {
    const response = await this.connection.send(
      createSetEthernetPortScannerXYBuffer(sender, false, port, data),
    );
    return response.ack;
  } catch (error) {
    if (error instanceof TimeoutError) return null;
    if (error instanceof ResponseError) return error.res.ack;
    throw error;
  }
};
