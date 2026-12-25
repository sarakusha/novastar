/* eslint-disable no-underscore-dangle,no-bitwise */
import { Transform, TransformCallback, TransformOptions } from 'stream';

import debugFactory from 'debug';

import { COMPUTER, Packet, RESPONSE } from './Packet';

const debug = debugFactory('novastar:decoder');

const empty = Buffer.alloc(0);

const preamble = Buffer.from([RESPONSE % 256, RESPONSE >>> 8]);

const lengthOffset = Packet.getOffsetOf('length');

export default class NovastarDecoder extends Transform {
  private buf: Buffer = empty;

  private last: Packet[] = [];

  constructor(
    options?: TransformOptions,
    private readonly acceptsPartial?: (header: Packet) => boolean,
  ) {
    super({
      ...options,
      readableObjectMode: true,
    });
  }

  public _transform(chunk: unknown, encoding: BufferEncoding, callback: TransformCallback) {
    if (Buffer.isBuffer(chunk)) {
      const data = Buffer.concat([this.buf, chunk]);
      this.buf = this.recognize(data);

      if (this.last.length > 0) debug(`>>> [${this.last.map((pkg) => pkg.serno).join(', ')}]`);
      this.last.length = 0;
    }
    callback();
  }

  _flush(callback: TransformCallback) {
    this.buf = empty;
    callback();
  }

  private recognize(data: Buffer): Buffer {
    for (let offset = 0; ;) {
      const rest = data.length - offset;
      if (rest <= 0) return empty;
      const start = data.indexOf(preamble, offset);
      if (start === -1) {
        // A serial read may end between the two response header bytes.
        return data[data.length - 1] === preamble[0] ? data.subarray(-1) : empty;
      }
      const frame = data.slice(start);
      if (frame.length < Packet.baseSize) return frame;
      const length = frame.readUInt16LE(lengthOffset);
      const total = length + Packet.baseSize;
      if (frame.length < total) {
        // A corrupt length must not hide subsequent responses. Only skip an
        // impossible header. A valid split payload may itself contain frames.
        if (
          this.acceptsPartial &&
          !this.acceptsPartial(new Packet(frame.subarray(0, Packet.baseSize)))
        ) {
          offset = start + 1;
          continue;
        }
        return frame;
      }
      const pkg = new Packet(frame.slice(0, total));
      if (Packet.crc(pkg) === pkg.crc) {
        if (pkg.destination === COMPUTER) {
          this.push(pkg);
          this.last.push(pkg);
        }
        offset = start + total;
      }
      if (offset <= start) {
        offset = start + 1;
      }
    }
  }
}
