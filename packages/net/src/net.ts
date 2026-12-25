import * as dgram from 'dgram';
import { createConnection, Socket } from 'net';
import os, { NetworkInterfaceInfo } from 'os';

import { API, Connection, notEmpty, Session } from '@novastar/codec';
import debugFactory from 'debug';
import { TypedEmitter } from 'tiny-typed-emitter';

import { getBroadcastAddress } from './broadcast';

const debug = debugFactory('novastar:net');

export const UDP_PORT = 3800;
export const MULTICAST_ADDRESS = '224.224.125.119';
const UDP_TIMEOUT = 1000;
export const REQ = 'rqProMI:';
export const RES = 'rpProMI:';
export const TCP_PORT = 5200;
const TCP_TIMEOUT = 1000;
const RECONNECT_DELAY_MS = 1000;
const KEEP_ALIVE_DELAY = 30000;

export interface NetBindingEvents {
  /**
   * @event open Triggered once after opening a connection to a device
   * @param address Device address
   */
  open(address: string): void;

  /**
   * @event close Triggered once after closing a connection to a device
   * @param address Device address
   */
  close(address: string): void;

  disconnect(address: string): void;
}

const interfaceSearch = (
  { address, netmask }: NetworkInterfaceInfo,
  dest?: string,
): Promise<string[]> =>
  new Promise<string[]>((resolve) => {
    const socket = dgram.createSocket('udp4');
    let completed = false;
    let timer: NodeJS.Timeout | undefined;
    const list: string[] = [];
    const complete = (): void => {
      if (completed) return;
      completed = true;
      clearTimeout(timer);
      try {
        socket.close();
      } catch (err) {
        debug('error while closing discovery socket on %s: %s', address, (err as Error).message);
      }
      resolve(list);
    };
    socket.on('error', (err) => {
      debug('discovery socket error on %s: %s', address, err.message);
      complete();
    });
    socket.on('message', (msg, rinfo) => {
      if (msg.toString().startsWith(RES) && !completed && !list.includes(rinfo.address)) {
        list.push(rinfo.address);
        debug('found %s via %s', rinfo.address, address);
      }
    });
    socket.bind(UDP_PORT, address, () => {
      try {
        socket.setBroadcast(true);
        socket.addMembership(MULTICAST_ADDRESS, address);
        socket.setMulticastTTL(128);
        timer = setTimeout(complete, UDP_TIMEOUT);
        const destination = dest ?? getBroadcastAddress(address, netmask);
        socket.send(REQ, UDP_PORT, destination, (err) => {
          if (err) {
            debug('discovery send error from %s to %s: %s', address, destination, err.message);
            complete();
          }
        });
        debug('search from %s to %s', address, destination);
      } catch (err) {
        debug('error while starting discovery on %s: %s', address, (err as Error).message);
        complete();
      }
    });
  });

/**
 * Finding network devices
 * @returns {Promise<string[]>} - addresses of found devices
 */
export const findNetDevices = async (dest?: string): Promise<string[]> => {
  const interfaces = Object.values<NetworkInterfaceInfo[] | undefined>(os.networkInterfaces())
    .filter(notEmpty)
    .reduce<NetworkInterfaceInfo[]>((res, values) => [...res, ...values], [])
    .filter((nic) => !nic.internal && nic.family === 'IPv4');
  const results = await Promise.all(interfaces.map((nic) => interfaceSearch(nic, dest)));
  return results.reduce<string[]>(
    (acc, list) => [...acc, ...list.filter((host) => !acc.includes(host))],
    [],
  );
};

/**
 * Network Session type
 */
export type NetSession = Session<Socket> & API;

const parseAddress = (address: string): [host: string, port: number] => {
  const [host, port = TCP_PORT] = address.split(':', 2);
  return [host, +port];
};

/**
 * @internal For documentation purposes only. Use singleton instance exported as `net`
 */
export class NetBinding extends TypedEmitter<NetBindingEvents> {
  #sessions: Record<string, NetSession> = {};
  readonly #retries = new Map<NetSession, NodeJS.Timeout>();

  /**
   * Get all network sessions
   */
  get sessions(): Readonly<Record<string, NetSession>> {
    return this.#sessions;
  }

  /**
   * Connect or reuse the session for this address. Requests may overlap by default.
   * Close the session before changing its ordering mode.
   * @param address host(:port)?
   * @param options.serial Wait for each operation before starting the next one.
   * Omitting the option preserves the ordering of an existing session.
   * @throws If the requested mode differs from the active session.
   */
  open(address: string, { serial }: { serial?: boolean } = {}): NetSession {
    const [host, port] = parseAddress(address);
    const fullAddress = `${host}:${port}`;
    const existing = this.sessions[fullAddress];
    if (existing) {
      if (serial !== undefined && serial !== existing.connection.isSerial)
        throw new Error(`Close ${fullAddress} before changing its request ordering`);
      return existing;
    }
    const socket = createConnection(port, host);
    const connection = new Connection(socket, { open: false, timeout: TCP_TIMEOUT, serial });
    const session = new Session(connection);
    this.#sessions[fullAddress] = session;
    let reconnectRequired = true;
    socket.on('connect', () => {
      if (this.#sessions[fullAddress] !== session) {
        socket.destroy();
        return;
      }
      reconnectRequired = true;
      connection.open();
    });
    connection.on('open', () => {
      this.emit('open', fullAddress);
      debug(`connection ${fullAddress} opened`);
    });
    socket.setKeepAlive(true, KEEP_ALIVE_DELAY);
    socket.on('error', (err) => {
      debug('error %s (%s)', err.message, address);
      const { code } = err as NodeJS.ErrnoException;
      if (code && ['ECONNREFUSED', 'ECONNRESET'].includes(code)) reconnectRequired = false;
    });
    socket.on('close', (hadError) => {
      connection.close();
      if (this.#sessions[fullAddress] !== session) return;
      if (hadError && reconnectRequired) {
        debug('try reconnect %s', address);
        reconnectRequired = false;
        const retry = setTimeout(() => {
          this.#retries.delete(session);
          if (this.#sessions[fullAddress] === session) socket.connect(port, host);
        }, RECONNECT_DELAY_MS);
        // A disconnect handler may immediately close or replace this session.
        this.#retries.set(session, retry);
        this.emit('disconnect', fullAddress);
      } else {
        this.close(fullAddress);
      }
    });
    return session;
  }

  /**
   * Cancel a pending connection or retry, or close an active network session.
   * @param address host(:port)?
   * @returns `false` if no connection is found
   */
  close(address: string): boolean {
    const [host, port] = parseAddress(address);
    const fullAddress = `${host}:${port}`;
    const session = this.sessions[fullAddress];
    if (session) {
      delete this.#sessions[fullAddress];
      clearTimeout(this.#retries.get(session));
      this.#retries.delete(session);
      const { connection } = session;
      const { stream: socket } = connection;
      connection.close();
      if (!socket.destroyed) socket.destroy();
      debug(`connection ${fullAddress} closed`);
      this.emit('close', fullAddress);
    }
    return session !== undefined;
  }

  /**
   * Close all network sessions, including pending connections and scheduled retries.
   */
  release(): void {
    for (const address of Object.keys(this.sessions)) this.close(address);
  }
}

/**
 * Binding to work with network devices
 */
export const net = new NetBinding();
