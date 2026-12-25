import { API, Connection, Session } from '@novastar/codec';
import Conf, { type Schema } from 'conf';
import debugFactory from 'debug';
import { SerialPort } from 'serialport';
import { OpenOptions, PortInfo } from '@serialport/bindings-cpp';
import { TypedEmitter } from 'tiny-typed-emitter';
import { discover, type DiscoveryOptions, readModel } from '../../../shared/discovery';

export type KnownDevice = [vendorId: string, productId: string];

const debug = debugFactory('novastar:serial');

const schema: Schema<{ knownDevices: KnownDevice[] }> = {
  knownDevices: {
    type: 'array',
    items: {
      type: 'array',
      items: {
        type: 'string',
        pattern: '[0-9a-fA-F]+',
      },
      minItems: 2,
    },
    default: [['10c4', 'ea60']],
  },
};

const config = new Conf({ projectName: 'novastar-serial', schema });

function usbId(id: string | number): string {
  return id.toString(16).toLowerCase().padStart(4, '0');
}

/** Return saved USB VID/PID pairs as lowercase hex, including older IDs without leading zeros. */
export const getKnownDevices = (): ReadonlyArray<KnownDevice> =>
  config.get('knownDevices').map(([vid, pid]) => [usbId(vid), usbId(pid)]);

debug(
  `known devices: ${getKnownDevices()
    .map(([VID, PID]) => `${VID}/${PID}`)
    .join(';')}`,
);

/** Save a USB vendor/product pair once. Accept numbers or hex strings and return the saved list. */
export const addKnownDevice = (
  vendorId: string | number,
  productId: string | number,
): ReadonlyArray<KnownDevice> => {
  const vendor = usbId(vendorId);
  const product = usbId(productId);
  const devices = getKnownDevices();
  if (!devices.some(([vid, pid]) => vid === vendor && pid === product)) {
    config.set('knownDevices', [...devices, [vendor, product]]);
  }
  return getKnownDevices();
};

/** Remove all matching USB pairs by number or hex string and return the remaining list. */
export const removeKnownDevice = (
  vendorId: string | number,
  productId: string | number,
): ReadonlyArray<KnownDevice> => {
  const vendor = usbId(vendorId);
  const product = usbId(productId);
  config.set(
    'knownDevices',
    getKnownDevices().filter(([vid, pid]) => vid !== vendor || pid !== product),
  );
  return getKnownDevices();
};

/** Clear the saved USB filter without opening any ports. */
export const clearKnownDevices = (): void => config.set('knownDevices', []);

function isNovastarUSBDevice(known: ReadonlyArray<KnownDevice>) {
  const ids = new Set(known.map(([vid, pid]) => `${usbId(vid)}:${usbId(pid)}`));
  return ({ vendorId, productId }: PortInfo): boolean =>
    Boolean(vendorId && productId && ids.has(`${usbId(vendorId)}:${usbId(productId)}`));
}

export interface SerialBindingEvents {
  /**
   * @event open Triggered once after opening a connection to a device
   * @param path serial path
   */
  open(path: string): void;
  /**
   * @event close Triggered once after closing a connection to a device
   * @param path serial path
   */
  close(path: string): void;
}

/**
 * Serial Session type
 */
export type SerialSession = Session<SerialPort> & API;

/**
 * List candidates matching saved USB IDs and any additional pairs in known.
 * Does not open ports. Use discoverSerialDevices to verify all serial ports.
 */
export const findSendingCards = async (
  known: ReadonlyArray<KnownDevice> = [],
): Promise<PortInfo[]> => {
  const ports = await listSerialPorts();
  return ports.filter(isNovastarUSBDevice(getKnownDevices().concat(known)));
};

/**
 * List all OS serial ports without opening them, including ports without USB IDs.
 * @see NovaLCT 5.9.4, Nova.LCT.Message.Server.ControllerProcessor.dll,
 * ControllerProcessor.UpdateEquipmentTable
 */
export const listSerialPorts = (): Promise<PortInfo[]> => SerialPort.list();

// NovaLCT 5.9.4, Nova.LCT.Message.Server.ControllerProcessor.dll,
// ControllerProcessor.AddEquipmentTable, EquipmentCommunicationType.COMPort.
const serialSettings = { baudRate: 115200, dataBits: 8, stopBits: 1, parity: 'none' } as const;

// On POSIX a driver can configure the port before trying the OS lock.
// Track our handles from the start of open until physical close, including
// late opens, so discovery cannot reconfigure a session or another scan.
const handles = new Map<SerialPort, 'session' | 'probe'>();

function track(port: SerialPort, owner: 'session' | 'probe') {
  handles.set(port, owner);
  port.once('close', () => handles.delete(port));
}

function isBusy(path: string, probesOnly = false) {
  for (const [port, owner] of handles) {
    if (port.path === path && (!probesOnly || owner === 'probe')) return true;
  }
  return false;
}

async function probeSerial({ path }: PortInfo, timeout: number) {
  if (isBusy(path)) throw new Error(`Serial port in use: ${path}`);
  const port = new SerialPort({ path, ...serialSettings, autoOpen: false, lock: true });
  track(port, 'probe');
  port.on('error', (error) => debug('Port %s: %s', path, error.message));
  await new Promise<void>((resolve, reject) => {
    let expired = false;
    const timer = setTimeout(() => {
      expired = true;
      reject(new Error('Serial port open timed out'));
    }, timeout);
    port.open((error) => {
      clearTimeout(timer);
      if (error) {
        handles.delete(port);
        reject(error);
      } else if (expired) port.close();
      else resolve();
    });
  });
  try {
    return await readModel(port, timeout);
  } finally {
    if (port.isOpen) {
      await new Promise<void>((resolve, reject) =>
        port.close((error) => (error ? reject(error) : resolve())),
      );
    }
  }
}

/** Options for active serial discovery. The timeout also bounds port opening separately. */
export type SerialDiscoveryOptions = DiscoveryOptions<PortInfo>;

/**
 * Open each selected port exclusively at 115200 8N1, read sender 0 and close it.
 * Returns responding ports with their numeric model codes. No VID/PID list is
 * required. Use filter to exclude unrelated equipment before any port is opened.
 * @see NovaLCT 5.9.4, Nova.LCT.Message.Server.ControllerProcessor.dll,
 * ControllerProcessor.UpdateEquipmentTable, AddEquipmentTable and ReadEquipmentType
 */
export async function discoverSerialDevices(options: SerialDiscoveryOptions = {}) {
  return discover(await listSerialPorts(), probeSerial, options);
}

/**
 * @internal For documentation purposes only. Use singleton instance exported as `serial`
 */
export class SerialBinding extends TypedEmitter<SerialBindingEvents> {
  private sessions = new Map<string, SerialSession>();

  private pending = new Map<string, { promise: Promise<SerialSession>; cancel: () => void }>();

  /**
   * Connect at the supplied path and baud rate. Concurrent callers share the first
   * caller's settings and session. Discovery holds its path until physical close.
   */
  async open(opts: OpenOptions): Promise<SerialSession> {
    const { path } = opts;
    const existing = this.sessions.get(path) ?? this.pending.get(path)?.promise;
    if (existing) return existing;
    if (isBusy(path, true)) throw new Error(`Serial discovery in progress: ${path}`);

    const port = new SerialPort({ ...opts, parity: 'none', autoOpen: false });
    track(port, 'session');
    let resolve!: (session: SerialSession) => void;
    let reject!: (error: Error) => void;
    const promise = new Promise<SerialSession>((onOpen, onError) => {
      resolve = onOpen;
      reject = onError;
    });
    const cancel = () => reject(new Error(`Serial open cancelled: ${path}`));
    this.pending.set(path, { promise, cancel });

    const finish = (error?: Error | null) => {
      if (error) handles.delete(port);
      // A cancelled OS open can complete after another caller has reopened this path.
      if (this.pending.get(path)?.promise !== promise) {
        if (!error) port.close();
        return;
      }
      this.pending.delete(path);
      if (error) {
        reject(error);
        return;
      }

      const connection = new Connection(port, { serial: true });
      const session = new Session(connection);
      this.sessions.set(path, session);
      const close = () => {
        if (this.sessions.get(path) === session) this.close(path);
      };
      connection.once('close', close);
      port.once('close', close);
      resolve(session);
      this.emit('open', path);
    };
    try {
      port.open(finish);
    } catch (error) {
      finish(error instanceof Error ? error : new Error(String(error)));
    }
    return promise;
  }

  /** Close a session or reject all pending callers for the path. Return false if idle. */
  close(path: string): boolean {
    const pending = this.pending.get(path);
    if (pending) {
      this.pending.delete(path);
      pending.cancel();
      return true;
    }
    const session = this.sessions.get(path);
    if (!session) return false;
    this.sessions.delete(path);
    session.close();
    const port = session.connection.stream;
    if (port.isOpen) port.close();
    this.emit('close', path);
    return true;
  }

  /** List connected sessions, excluding ports still opening. */
  getSessions(): SerialSession[] {
    return [...this.sessions.values()];
  }

  /** Cancel pending opens and close all sessions belonging to this binding. */
  release(): void {
    for (const path of [...this.pending.keys(), ...this.sessions.keys()]) this.close(path);
  }
}

/**
 * Binding to work with serial devices
 */
export const serial = new SerialBinding();

const release = () => serial.release();

process.on('SIGINT', release);
process.on('SIGTERM', release);

// export default serial;
