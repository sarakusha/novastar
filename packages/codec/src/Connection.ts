import { Duplex } from 'stream';

import debugFactory from 'debug';
import pump from 'pump';
import { TypedEmitter } from 'tiny-typed-emitter';

import ConnectionClosedError from './ConnectionClosedError';
import NovastarDecoder from './NovastarDecoder';
import { ErrorType, Packet } from './Packet';
import Request, { isNotBroadcast, validateRequest } from './Request';
import ResponseError from './ResponseError';
import TimeoutError from './TimeoutError';

type ResolveResponse = (res: Packet) => void;

type WaitingRequest = [req: Request, resolve: ResolveResponse];

export interface ConnectionEvents {
  /**
   * The open event happens when the connection is opened and ready for writing
   */
  open(): void;
  /**
   * The close event is emitted when the connection is closed.
   */
  close(): void;
}

const debug = debugFactory('novastar:connection');
const debugWrite = debugFactory('novastar:encoder');
const sequenceCount = 256;

// NovaLCT 5.9.4, Nova.LCT.GigabitSystem.DataClass.dll, SystemAddress.
// The low-level codec cannot depend on the generated native package.
const broadcastSender = 0xff;
const broadcastPort = 0xff;
const broadcastCard = 0xffff;

// Unlike NovaLCT's single outstanding request per connection, independent TCP
// requests can overlap. A sequence number alone can match an earlier exchange.
function matchesReply(req: Request, res: Packet): boolean {
  return (
    req.serno === res.serno &&
    (req.destination === broadcastSender || req.destination === res.source) &&
    req.deviceType === res.deviceType &&
    (req.port === broadcastPort || req.port === res.port) &&
    (req.rcvIndex === broadcastCard || req.rcvIndex === res.rcvIndex) &&
    req.io === res.io &&
    req.address === res.address
  );
}

type Result<SkipErrors extends boolean = false> = SkipErrors extends false ? Packet : Packet | null;

type Response<Broadcast extends boolean, SkipErrors extends boolean = false> = Promise<
  Broadcast extends false ? Result<SkipErrors> : void
>;

type ConnectionParams = {
  /**
   * automatically opens this connection, see {@link Connection.open}
   * @default true
   */
  open?: boolean;
  /**
   * Default timeout for this connection
   * @default 1000
   */
  timeout?: number;
  /**
   * Maximum default data length in single {@link Request} for this connection
   * @default 256
   */
  maxLength?: number;
  /**
   * Whether to process requests serially
   * @default false
   */
  serial?: boolean;
};

/**
 * Wrapper for I/O stream using {@link Request} for out and {@link Packet} to in
 */
export default class Connection<S extends Duplex> extends TypedEmitter<ConnectionEvents> {
  /**
   * Default timeout for this connection
   */
  public timeout = 1000;

  /**
   * Maximum default data length in single {@link Request} for this connection
   */
  public maxLength = 256;

  protected ready = Promise.resolve();

  protected queue: WaitingRequest[] = [];

  readonly #pending = new Set<(reason: Error) => void>();

  private draining?: Promise<void>;

  private decoder: NovastarDecoder | undefined;

  private connected = false;

  protected serial = false;

  /**
   * Constructor
   * @param stream - wrapped I/O stream
   */
  constructor(
    readonly stream: S,
    { open = true, timeout = 1000, maxLength = 256, serial = false }: ConnectionParams = {},
  ) {
    super();
    this.timeout = timeout;
    this.maxLength = maxLength;
    this.serial = serial;
    if (open) this.open();
  }

  /**
   * Returns true if the connection is ready for writing.
   */
  get isConnected(): boolean {
    return this.connected;
  }

  /** Whether complete requests run one at a time, including the wait for each reply. */
  get isSerial(): boolean {
    return this.serial;
  }

  /**
   * Attach the response decoder and enable writes.
   * Emits {@link ConnectionEvents.open}
   */
  public open(): void {
    if (this.connected) return;
    const decoder = new NovastarDecoder(undefined, (header) =>
      this.queue.some(
        ([req]) =>
          matchesReply(req, header) &&
          header.length <= Math.max(this.getMaxLength(req), req.length),
      ),
    );
    this.decoder = decoder;
    decoder.on('data', this.listener);
    pump(this.stream, decoder, (err) => {
      if (this.decoder !== decoder) return;
      if (err) debug(`Error while pump: ${err.message}`);
      this.close();
    });
    this.connected = true;
    debug('open');
    this.emit('open');
  }

  /**
   * Detaches streams. Emits {@link ConnectionEvents.close}
   */
  public close(): void {
    this.disconnect(this.stream.errored ?? new ConnectionClosedError());
  }

  private disconnect(reason: Error): void {
    if (!this.connected) return;
    this.connected = false;
    for (const fail of this.#pending) fail(reason);
    this.decoder?.off('data', this.listener);
    this.stream.unpipe(this.decoder);
    this.decoder?.destroy();
    this.decoder = undefined;
    debug('close');
    this.emit('close');
  }

  /**
   * Send a request, splitting it into chunks of up to `maxLength` bytes and combining replies.
   * With `serial: true`, all chunks finish before the next send or trySend starts.
   * Otherwise independent send and trySend calls may overlap.
   * @param req - request
   * @returns If the request is not broadcast, then a successful response to the request is
   * returned. If the response status is not successful or a timeout occurs, an exception is thrown.
   * Broadcast writes do not wait for a reply. They reject if the stream fails or the
   * connection closes before the transport completes the write.
   * Resolving does not confirm delivery to the device.
   * @see NovaLCT 5.9.4, Nova.IO.Port.NotExclusiveCommProcessorBase.dll —
   * NotExclusiveCommProcessorBase.commThreadFunSendRequest (WaitDataLength = 0).
   * @see ConnectionClosedError
   * @see TimeoutError
   * @see ResponseError
   */
  public send<Broadcast extends boolean>(req: Request<Broadcast>): Response<Broadcast>;

  public send(req: Request<boolean>): Promise<Packet | void> {
    const decoder = this.decoder;
    const execute = async () => {
      const chunks = Request.makeChunks(req, this.getMaxLength(req));
      const responses: Packet[] = [];
      for (const chunk of chunks) {
        if (this.decoder !== decoder) throw new ConnectionClosedError();
        // Start the first chunk immediately so a following trySend cannot overtake it.
        // eslint-disable-next-line no-await-in-loop
        const response = await this.sendImpl(chunk);
        if (response) responses.push(response);
      }
      const [first] = responses;
      if (responses.length <= 1) return first;

      const total = Buffer.concat(responses.map((res) => res.data));
      const result = new Packet(total.length + Packet.baseSize);
      Packet.raw(first).copy(Packet.raw(result));
      result.length = total.length;
      total.copy(result.data);
      Packet.crc(result, true);
      return result;
    };
    return this.scheduleRequest(execute);
  }

  private scheduleRequest<T>(execute: () => Promise<T>): Promise<T> {
    if (!this.serial) return execute();
    const result = this.ready.then(execute);
    // Keep the error on the caller's promise. A failed operation must not stall the port.
    this.ready = result.then(
      () => undefined,
      () => undefined,
    );
    return result;
  }

  /**
   * Sends a request, `length` of which does not exceed `maxLength`.
   * Uses the same ordering as send. Transport failures still reject the promise.
   * @param req
   * @returns In case of no response by timeout, returns null. Don't forget to check the `ack`
   * status of a response packet.
   */
  public trySend(req: Request): Promise<Packet | null> {
    const decoder = this.decoder;
    return this.scheduleRequest(async () => {
      if (this.decoder !== decoder) throw new ConnectionClosedError();
      return this.sendImpl(req, true);
    });
  }

  protected sendImpl<Broadcast extends boolean, SkipErrors extends boolean = false>(
    req: Request<Broadcast>,
    skipError?: SkipErrors,
  ): Response<Broadcast, SkipErrors>;

  protected async sendImpl(
    req: Request<boolean>,
    skipErrors?: boolean,
  ): Promise<Packet | null | void> {
    const { decoder } = this;
    if (!decoder) throw new ConnectionClosedError();
    const maxLength = this.getMaxLength(req);
    if (validateRequest(req, maxLength) > maxLength)
      throw new TypeError(
        `The request size is too large. Use "send" instead of "trySend", maxLength: ${maxLength}`,
      );
    // Only a saturated transport blocks unrelated network writes.
    while (this.draining) {
      // eslint-disable-next-line no-await-in-loop
      await this.draining;
    }
    if (this.decoder !== decoder || this.stream.destroyed)
      throw this.stream.errored ?? new ConnectionClosedError();

    if (isNotBroadcast(req) && this.queue.some(([pending]) => pending.serno === req.serno)) {
      if (this.queue.length >= sequenceCount)
        throw new Error('All request sequence numbers are in use');
      const reserved = new Set(this.queue.map(([pending]) => pending.serno));
      const copy = new Request(req);
      while (reserved.has(copy.serno)) copy.serno = (copy.serno + 1) % sequenceCount;
      req = copy;
    }

    Request.crc(req, true);
    const bytes = Buffer.from(Request.raw(req));
    debugWrite(`<<< [${req.serno}:${req.tag ?? ''}]`);
    if (isNotBroadcast(req)) {
      // A fast reply can arrive before write() returns or the stream drains.
      const reply = this.wait(req, skipErrors);
      this.write(bytes, decoder);
      const res = await reply;
      if (!skipErrors && res && res.ack !== ErrorType.Succeeded) {
        const err = new ResponseError(res, req.tag);
        debug(err.message);
        throw err;
      }
      return res;
    }

    await new Promise<void>((resolve, reject) => {
      const fail = (error: Error) => {
        this.#pending.delete(fail);
        reject(error);
      };
      this.#pending.add(fail);
      this.write(bytes, decoder, () => {
        this.#pending.delete(fail);
        if (this.stream.errored || this.stream.destroyed)
          reject(this.stream.errored ?? new ConnectionClosedError());
        else resolve();
      });
    });
  }

  private write(bytes: Buffer, decoder: NovastarDecoder, written?: () => void): void {
    try {
      const accepted = this.stream.write(bytes, (error) => {
        if (this.decoder !== decoder) return;
        if (error) this.disconnect(error);
        else written?.();
      });
      if (!accepted && this.decoder === decoder) {
        this.draining = new Promise<void>((resolve) => {
          const finish = () => {
            this.stream.off('drain', finish);
            this.off('close', finish);
            this.draining = undefined;
            resolve();
          };
          this.stream.once('drain', finish);
          this.once('close', finish);
        });
      }
    } catch (error) {
      this.disconnect(error instanceof Error ? error : new Error(String(error)));
    }
  }

  protected wait<SkipErrors extends boolean = false>(
    req: Request,
    skipErrors?: SkipErrors,
  ): Promise<Result<SkipErrors>>;

  protected wait(req: Request, skipErrors?: boolean): Promise<Packet | null> {
    return new Promise<Packet | null>((resolve, reject) => {
      let timer: NodeJS.Timeout;
      const complete = (): void => {
        clearTimeout(timer);
        this.queue = this.queue.filter(([, done]) => done !== resolveResponse);
        this.#pending.delete(fail);
      };
      const fail = (reason: Error) => {
        complete();
        reject(reason);
      };
      const rejectTimeout = (): void => {
        complete();
        if (skipErrors) return resolve(null);
        const err = new TimeoutError(req, req.tag);
        debug(err.message);
        return reject(err);
      };
      const resolveResponse: ResolveResponse = (res) => {
        complete();
        resolve(res);
      };
      timer = global.setTimeout(rejectTimeout, req.timeout ?? this.timeout);
      this.#pending.add(fail);
      this.queue.push([req, resolveResponse]);
    });
  }

  protected listener = (res: Packet): void => {
    const [, resolve] = this.queue.find(([req]) => matchesReply(req, res)) ?? [];
    if (resolve) resolve(res);
    else if (res.source !== broadcastSender && res.ack !== ErrorType.Timeout) {
      debug(`Unknown package ${JSON.stringify(res)}`);
    }
  };

  protected getMaxLength(req: Request<boolean>): number {
    return req.maxLength ?? this.maxLength;
  }
}
