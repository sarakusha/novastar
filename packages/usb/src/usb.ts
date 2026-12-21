import { type Duplex } from 'node:stream';

import { type API, Connection, IO, type Request, Session } from '@novastar/codec';
import { type Device, usb as libusb } from 'usb';

import { discover, type DiscoveryOptions, readModel } from '../../../shared/discovery';
import { candidates, matchesIds, openStream } from './transport';

/** A controller location on this host. Re-enumerate after reconnecting a cable. */
export interface UsbDeviceInfo {
  /** Opaque USB location, independent of the controller's factory serial number. */
  path: string;
  busNumber: number;
  deviceAddress: number;
}

/** A codec session compatible with @novastar/native and @novastar/screen. */
export type UsbSession = Session<Duplex> & API;

export interface UsbOptions {
  /** Reject register writes before transmission. Defaults to false. */
  readOnly?: boolean;
}

/**
 * List USB candidates without opening them or sending any requests.
 * @see NovaLCT 5.9.4, Nova.LCT.Message.Server.ControllerProcessor.dll, UsbDeviceEnumerator.GetAllDevice
 * @see NovaLCT 5.9.4, Nova.IO.Communication.UsbController.dll, UsbController.FindOurIntfNum
 */
export const findUsbDevices = (): UsbDeviceInfo[] => candidates().map(({ info }) => info);

/** Options for active discovery of native USB controllers. */
export type UsbDiscoveryOptions = DiscoveryOptions<UsbDeviceInfo>;

/**
 * Read the numeric model of sender 0 on each available USB path. A temporary
 * read-only stream is released before returning. Busy devices are skipped.
 * @see NovaLCT 5.9.4, Nova.LCT.Message.Server.ControllerProcessor.dll,
 * ControllerProcessor.ReadEquipmentType
 */
export async function discoverUsbDevices(
  options: UsbDiscoveryOptions = {},
): Promise<Array<UsbDeviceInfo & { model: number }>> {
  const devices = candidates();
  const byPath = new Map(devices.map(({ info, device }) => [info.path, device]));
  return discover(
    devices.map(({ info }) => info),
    async ({ path }, timeout) => {
      const device = byPath.get(path);
      if (!device) throw new Error(`USB path unavailable: ${path}`);
      const stream = openStream(device, true);
      const closed = new Promise<void>((resolve) => stream.once('close', resolve));
      const model = await readModel(stream, timeout).finally(async () => {
        stream.destroy();
        await closed;
      });
      if (stream.errored) throw stream.errored;
      return model;
    },
    options,
  );
}

/**
 * Notify the caller when a matching VID/PID attaches or detaches. Re-enumerate
 * with findUsbDevices to check the interface. Call the returned function to stop.
 */
export function watchUsbDevices(listener: () => void): () => void {
  const changed = (device: Device) => {
    if (matchesIds(device)) listener();
  };
  libusb.on('attach', changed);
  libusb.on('detach', changed);
  return () => {
    libusb.off('attach', changed);
    libusb.off('detach', changed);
  };
}

// A second request's timeout must start only after the previous exchange completes.
// Queue complete codec calls, including any chunks, through the same chain.
class UsbConnection extends Connection<Duplex> {
  private pending = Promise.resolve();

  constructor(
    stream: Duplex,
    private readonly readOnly: boolean,
  ) {
    super(stream);
  }

  private schedule<T>(request: Request<boolean>, execute: () => Promise<T>): Promise<T> {
    const result = this.pending.then(() => {
      if (this.readOnly && request.io !== IO.Read)
        throw new Error('Read-only NovaStar USB session');
      return execute();
    });
    this.pending = result.then(
      () => undefined,
      () => undefined,
    );
    return result;
  }

  override send<B extends boolean>(request: Request<B>) {
    return this.schedule(request, () => super.send(request));
  }

  override trySend(request: Request) {
    return this.schedule(request, () => super.trySend(request));
  }
}

interface Entry {
  session: UsbSession;
  readOnly: boolean;
  closed: Promise<void>;
}

/** Manages USB sessions by physical location. Use the shared usb instance. */
export class UsbBinding {
  private readonly entries = new Map<string, Entry>();

  /**
   * Claim the bulk interface at a discovered path or reuse its existing session.
   * Opening sends no commands. A different access mode requires closing first.
   * @see NovaLCT 5.9.4, Nova.IO.Communication.UsbController.dll, UsbController.Open
   */
  async open(path: string, { readOnly = false }: UsbOptions = {}): Promise<UsbSession> {
    const current = this.entries.get(path);
    if (current) {
      if (!current.session.isConnected || current.session.connection.stream.destroyed) {
        await current.closed;
        return this.open(path, { readOnly });
      }
      if (readOnly !== current.readOnly) throw new Error('USB session access mode mismatch');
      return current.session;
    }
    const match = candidates().find(({ info }) => info.path === path);
    if (!match) throw new Error(`NovaStar USB device not found: ${path}`);
    const stream = openStream(match.device, readOnly);
    const connection = new UsbConnection(stream, readOnly);
    const session = new Session(connection);
    connection.once('close', () => stream.destroy());
    const closed = new Promise<void>((resolve) => {
      stream.once('close', () => {
        this.entries.delete(path);
        connection.close();
        resolve();
      });
    });
    this.entries.set(path, { session, readOnly, closed });
    return session;
  }

  /** Return currently connected sessions, excluding those being closed. */
  getSessions(): UsbSession[] {
    return Array.from(this.entries.values(), ({ session }) => session).filter(
      (session) => session.isConnected && !session.connection.stream.destroyed,
    );
  }

  /** Close the session and await interface release. Returns false for an unknown path. */
  async close(path: string): Promise<boolean> {
    const entry = this.entries.get(path);
    if (!entry) return false;
    entry.session.close();
    await entry.closed;
    return true;
  }

  /** Close all sessions and wait for pending transfers and interface releases. */
  async release(): Promise<void> {
    await Promise.all([...this.entries.keys()].map((path) => this.close(path)));
  }
}

/** Shared native USB binding. */
export const usb = new UsbBinding();
