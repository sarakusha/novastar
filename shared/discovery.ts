import type { Duplex } from 'node:stream';

import { Connection, decodeUIntLE } from '@novastar/codec';
import createReadDeviceType from '@novastar/native/api/ReadDeviceType';
import AddressMapping from '@novastar/native/AddressMapping';

/** Options for an explicit scan. The default is to check every candidate. */
export interface DiscoveryOptions<T> {
  /** Return false to skip a port or USB location before opening it. */
  filter?: (device: T) => boolean;
  /** Reply timeout in milliseconds. Defaults to 1000. */
  timeout?: number;
  /** Report a failed candidate without stopping discovery on the other paths. */
  onError?: (device: T, error: unknown) => void;
}

/**
 * NovaLCT 5.9.4, Nova.LCT.Message.Server.ControllerProcessor.dll,
 * ControllerProcessor.HandshakeEquipment and ReadEquipmentType. Read sender 0
 * only. Do not assign new addresses, enumerate downstream senders or write
 * any registers during discovery.
 */
class SenderProbe extends Connection<Duplex> {
  readonly request = createReadDeviceType(0);

  constructor(stream: Duplex, timeout: number) {
    super(stream, { open: false, timeout });
    // The codec checks CRC, host destination and sequence. A delayed response
    // with a reused sequence number must also match this particular read.
    const accept = this.listener;
    this.listener = (packet) => {
      const { request } = this;
      if (
        packet.source === request.destination &&
        packet.deviceType === request.deviceType &&
        packet.io === request.io &&
        packet.address === request.address
      )
        accept(packet);
    };
    this.open();
  }
}

/** Check one temporary stream. Its owner is responsible for closing the port. */
export async function readModel(stream: Duplex, timeout: number): Promise<number> {
  const probe = new SenderProbe(stream, timeout);
  try {
    const reply = await probe.send(probe.request);
    // NovaLCT 5.9.4, Nova.Equipment.Protocol.TGProtocol.dll,
    // TGProtocolParser.ParsDeviceType and ParsDeviceType2Byte.
    if (
      reply.length !== AddressMapping.DeviceTypeOccupancy &&
      reply.length !== AddressMapping.ControllerModelIdOccupancy
    )
      throw new Error('Invalid sender type length');
    return decodeUIntLE(reply);
  } finally {
    probe.close();
  }
}

/** Probe independent paths once each and keep the original enumeration order. */
export async function discover<T extends { path: string }>(
  devices: readonly T[],
  probe: (device: T, timeout: number) => Promise<number>,
  { filter, onError, timeout = 1000 }: DiscoveryOptions<T>,
): Promise<Array<T & { model: number }>> {
  if (!Number.isSafeInteger(timeout) || timeout <= 0 || timeout > 0x7fffffff) {
    throw new RangeError('Invalid discovery timeout');
  }
  const unique = new Map(devices.map((device) => [device.path, device]));
  const candidates = [...unique.values()].filter((device) => !filter || filter(device));
  const results = await Promise.allSettled(
    candidates.map(async (device) => {
      return { ...device, model: await probe(device, timeout) };
    }),
  );
  // Run callbacks only after every temporary handle has finished its probe.
  return results.flatMap((result, index) => {
    if (result.status === 'fulfilled') return [result.value];
    onError?.(candidates[index], result.reason);
    return [];
  });
}
